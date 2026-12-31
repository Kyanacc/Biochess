import { randomUUID } from "node:crypto";
import { getStore } from "@netlify/blobs";
import rules from "./account-rules.cjs";

export function avatarStore() {
  return getStore({ name: "biochess-avatars", consistency: "strong" });
}

export async function saveAvatar(dataUrl: unknown) {
  const { contents, extension } = rules.parseAvatar(dataUrl);
  const filename = `${randomUUID()}.${extension}`;
  await avatarStore().set(filename, Uint8Array.from(contents).buffer);
  return `/api/avatars/${filename}`;
}
