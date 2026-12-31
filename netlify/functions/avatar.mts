import type { Config, Context } from "@netlify/functions";
import { avatarStore } from "../../lib/avatars.js";

export default async function avatar(_request: Request, context: Context) {
  const filename = context.params.filename;
  const match = /^[a-f0-9-]{36}\.(png|jpg|webp)$/.exec(filename);
  if (!match) return new Response(null, { status: 404 });

  const image = await avatarStore().get(filename, { type: "arrayBuffer" });
  if (!image) return new Response(null, { status: 404 });
  return new Response(image, {
    headers: {
      "content-type": match[1] === "jpg" ? "image/jpeg" : `image/${match[1]}`,
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff"
    }
  });
}

export const config: Config = { path: "/api/avatars/:filename", method: "GET" };
