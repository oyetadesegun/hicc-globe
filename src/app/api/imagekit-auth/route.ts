import { NextResponse } from 'next/server';
import crypto from 'crypto';

// Use ImageKit SDK or just create signature natively for ImageKit V1 Auth
export async function GET() {
  try {
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY || "private_dummy_key";
    
    // Generate simple UUID-like string for token
    const token = crypto.randomUUID();
    
    // Set expiration strictly to Next 30 minutes in seconds
    const expire = Math.floor(Date.now() / 1000) + 60 * 30;

    // Create HMAC SHA1 signature
    const signature = crypto
      .createHmac("sha1", privateKey)
      .update(token + expire)
      .digest("hex");

    return NextResponse.json({
      token,
      expire,
      signature,
    });
  } catch (error) {
    console.error("ImageKit Auth Error:", error);
    return NextResponse.json(
      { error: "Failed to generate ImageKit auth parameters" },
      { status: 500 }
    );
  }
}
