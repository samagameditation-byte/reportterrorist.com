import { NextRequest, NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";
import {
  getAuthoritiesForReport,
  formatReportForAuthority,
  formatReportSubject,
  type Report,
} from "@/lib/authorities";
import { sendEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/rate-limit";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0] ??
    request.headers.get("x-real-ip") ??
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many reports. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const form = await request.formData();

    const platform = form.get("platform") as string;
    const contentUrl = form.get("contentUrl") as string;
    const profileUrl = form.get("profileUrl") as string;
    const category = form.get("category") as string;
    const description = form.get("description") as string;
    const anonymous = form.get("anonymous") === "true";
    const firstName = anonymous ? undefined : (form.get("firstName") as string);
    const lastName = anonymous ? undefined : (form.get("lastName") as string);
    const email = anonymous ? undefined : (form.get("email") as string);
    const country = form.get("country") as string;
    const screenshots = form.getAll("screenshots") as File[];

    if (!platform || !contentUrl || !profileUrl || !category || !description || !country) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    if (!anonymous && (!firstName || !lastName || !email)) {
      return NextResponse.json(
        { error: "Name and email required for non-anonymous reports." },
        { status: 400 }
      );
    }

    if (description.length > 2000) {
      return NextResponse.json(
        { error: "Description too long (max 2000 characters)." },
        { status: 400 }
      );
    }

    const reference = `RT-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
    const supabase = getSupabase();

    // Upload screenshots to Supabase Storage
    const screenshotUrls: string[] = [];
    for (const file of screenshots.slice(0, 3)) {
      if (file.size > 5 * 1024 * 1024) continue;
      if (!["image/png", "image/jpeg", "image/webp"].includes(file.type))
        continue;

      const ext = file.type.split("/")[1];
      const path = `reports/${reference}/${crypto.randomUUID()}.${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const { error: uploadError } = await supabase.storage
        .from("screenshots")
        .upload(path, buffer, { contentType: file.type });

      if (!uploadError) {
        const {
          data: { publicUrl },
        } = supabase.storage.from("screenshots").getPublicUrl(path);
        screenshotUrls.push(publicUrl);
      }
    }

    // Store report in database
    const { error: dbError } = await supabase.from("reports").insert({
      reference,
      platform,
      content_url: contentUrl,
      profile_url: profileUrl,
      category,
      description,
      screenshot_urls: screenshotUrls,
      anonymous,
      first_name: firstName || null,
      last_name: lastName || null,
      email: email || null,
      country,
      ip_hash: crypto.createHash("sha256").update(ip).digest("hex"),
      status: "pending",
    });

    if (dbError) {
      console.error("DB insert error:", dbError);
      return NextResponse.json(
        { error: "Failed to save report." },
        { status: 500 }
      );
    }

    // Forward to authorities via email
    const report: Report = {
      id: reference,
      reference,
      platform,
      contentUrl,
      profileUrl,
      category,
      description,
      screenshotUrls,
      anonymous,
      firstName,
      lastName,
      email,
      country,
      createdAt: new Date().toISOString(),
    };

    const authorities = getAuthoritiesForReport(report);
    const emailBody = formatReportForAuthority(report);
    const emailSubject = formatReportSubject(report);

    const emailPromises = authorities.map((auth) =>
      sendEmail({
        to: auth.email,
        subject: emailSubject,
        text: emailBody,
      }).catch((err) =>
        console.error(`Failed to email ${auth.name}:`, err)
      )
    );

    await Promise.allSettled(emailPromises);

    // Update status
    await supabase
      .from("reports")
      .update({
        status: "forwarded",
        forwarded_to: authorities.map((a) => a.name),
        forwarded_at: new Date().toISOString(),
      })
      .eq("reference", reference);

    return NextResponse.json({ reference, success: true });
  } catch (err) {
    console.error("Report submission error:", err);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
