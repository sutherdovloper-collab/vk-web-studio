// @ts-expect-error Resolved by the Deno runtime; some TypeScript setups cannot resolve JSR imports.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
// @ts-expect-error Resolved by the Deno runtime; some TypeScript setups cannot resolve JSR imports.
import { withSupabase } from "jsr:@supabase/server@^1";

declare const Deno: {
    env: {
        get(name: string): string | undefined;
    };
};

interface ContactPayload {
    name: string;
    email: string;
    message: string;
}

interface RateLimitResult {
    data: boolean | null;
    error: unknown;
}

interface SupabaseFunctionContext {
    supabaseAdmin: {
        schema(name: string): {
            rpc(
                functionName: string,
                args: { p_rate_key: string }
            ): Promise<RateLimitResult>;
        };
    };
}

console.info("VK Web Studio email function started");

async function hashIP(ip: string, secret: string): Promise<string> {
    const encoder = new TextEncoder();

    const key = await crypto.subtle.importKey(
        "raw",
        encoder.encode(secret),
        { name: "HMAC", hash: "SHA-256" },
        false,
        ["sign"]
    );

    const signature = await crypto.subtle.sign(
        "HMAC",
        key,
        encoder.encode(ip)
    );

    return Array.from(new Uint8Array(signature))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
}

export default {
    fetch: withSupabase(
        { auth: "publishable" },
        async (req: Request, ctx: SupabaseFunctionContext) => {
            if (req.method !== "POST") {
                return Response.json(
                    { error: "Method not allowed" },
                    { status: 405 }
                );
            }

            try {
                const contentType = req.headers.get("content-type") || "";

                if (!contentType.includes("application/json")) {
                    return Response.json(
                        { error: "Content-Type must be application/json" },
                        { status: 415 }
                    );
                }

                const rawBody = await req.text();

                if (new TextEncoder().encode(rawBody).length > 10000) {
                    return Response.json(
                        { error: "Request is too large" },
                        { status: 413 }
                    );
                }

                let payload: ContactPayload;

                try {
                    payload = JSON.parse(rawBody) as ContactPayload;
                } catch {
                    return Response.json(
                        { error: "Invalid JSON" },
                        { status: 400 }
                    );
                }

                const name =
                    typeof payload?.name === "string" ? payload.name.trim() : "";

                const email =
                    typeof payload?.email === "string" ? payload.email.trim() : "";

                const message =
                    typeof payload?.message === "string"
                        ? payload.message.trim()
                        : "";

                if (!name || !email || !message) {
                    return Response.json(
                        { error: "All fields are required" },
                        { status: 400 }
                    );
                }

                if (
                    name.length > 120 ||
                    email.length > 200 ||
                    message.length > 2100
                ) {
                    return Response.json(
                        { error: "One or more fields are too long" },
                        { status: 400 }
                    );
                }

                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if (!emailPattern.test(email)) {
                    return Response.json(
                        { error: "Invalid email address" },
                        { status: 400 }
                    );
                }

                const hashSecret = Deno.env.get("RATE_LIMIT_HASH_SECRET");

                if (!hashSecret) {
                    throw new Error("Rate-limit hash secret is not configured");
                }

                // Use the IP headers supplied by the hosting gateway.
                // Do not use a client-supplied X-Forwarded-For value.
                const clientIP =
                    req.headers.get("cf-connecting-ip") ||
                    req.headers.get("x-real-ip");

                if (!clientIP) {
                    return Response.json(
                        { error: "Unable to verify request source" },
                        { status: 503 }
                    );
                }

                const rateKey = await hashIP(clientIP, hashSecret);

                const { data: allowed, error: rateLimitError } =
                    await ctx.supabaseAdmin
                        .schema("public")
                        .rpc("check_email_rate_limit", {
                            p_rate_key: rateKey,
                        });

                if (rateLimitError) {
                    console.error("Rate limit error:", rateLimitError);

                    return Response.json(
                        { error: "Could not verify request limit" },
                        { status: 503 }
                    );
                }

                if (allowed !== true) {
                    return Response.json(
                        { error: "Too many requests. Please try again later." },
                        {
                            status: 429,
                            headers: { "Retry-After": "900" },
                        }
                    );
                }

                const apiKey = Deno.env.get("RESEND_API_KEY");

                if (!apiKey) {
                    throw new Error("Email service is not configured");
                }

                const response = await fetch(
                    "https://api.resend.com/emails",
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${apiKey}`,
                        },
                        body: JSON.stringify({
                            from: "VK Web Studio <onboarding@resend.dev>",
                            to: ["vijnatakishore@gmail.com"],
                            subject: "New Client Inquiry - VK Web Studio",
                            text: `
New contact form submission!

Name: ${name}
Email: ${email}

Project Details:
${message}
              `,
                        }),
                    }
                );

                if (!response.ok) {
                    const result = await response.text();
                    console.error("Resend error:", result);

                    return Response.json(
                        { error: "Email could not be sent" },
                        { status: 502 }
                    );
                }

                return Response.json({
                    success: true,
                    message: "Email notification sent successfully",
                });

            } catch (error) {
                console.error("Function error:", error);

                return Response.json(
                    { error: "Something went wrong" },
                    { status: 500 }
                );
            }
        }
    ),
};
