import sharp from "sharp";
import type { APIRoute } from "astro";

export const GET: APIRoute = async () => {
  const background = new TextEncoder()
    .encode(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
 <defs><radialGradient id="light"><stop stop-color="#352667"/><stop offset="1" stop-color="#08080b"/></radialGradient></defs>
 <rect width="1200" height="630" fill="#08080b"/>
 <circle cx="950" cy="310" r="530" fill="url(#light)"/>
 <g font-family="DejaVu Sans, Arial, sans-serif"><text x="84" y="300" font-weight="bold" font-size="96" letter-spacing="-5" fill="#faf9ff">ZenStream</text>
 <text x="90" y="376" font-size="37" fill="#c6bfd9">Your media. Self-hosted.</text></g></svg>`);
  const icon = await sharp("public/assets/icon.webp")
    .resize(370, 370, { fit: "contain", background: "#00000000" })
    .png()
    .toBuffer();
  const png = await sharp(background)
    .composite([{ input: icon, left: 750, top: 130 }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
