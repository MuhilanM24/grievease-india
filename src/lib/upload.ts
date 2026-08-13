import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { firebaseStorage } from "./firebase";
import { dataUrlToBlob } from "./images";

async function uploadImgbb(dataUrl: string): Promise<string | null> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!key) return null;
  const base64 = dataUrl.split(",")[1];
  if (!base64) return null;
  const body = new FormData();
  body.append("key", key);
  body.append("image", base64);
  const res = await fetch("https://api.imgbb.com/1/upload", { method: "POST", body });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.data?.url || json?.data?.display_url || null;
}

async function uploadCloudinary(dataUrl: string): Promise<string | null> {
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;
  if (!cloud || !preset) return null;
  const body = new FormData();
  body.append("file", dataUrl);
  body.append("upload_preset", preset);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
    method: "POST",
    body,
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json?.secure_url || null;
}

async function uploadFirebase(userId: string, dataUrl: string, index: number): Promise<string | null> {
  if (!firebaseStorage) return null;
  const blob = dataUrlToBlob(dataUrl);
  const path = `complaints/${userId}/${Date.now()}_${index}.jpg`;
  const r = ref(firebaseStorage, path);
  await uploadBytes(r, blob, { contentType: "image/jpeg" });
  return getDownloadURL(r);
}

export async function uploadProofPhoto(userId: string, dataUrl: string, index: number): Promise<string> {
  if (dataUrl.startsWith("http")) return dataUrl;
  try {
    const imgbb = await uploadImgbb(dataUrl);
    if (imgbb) return imgbb;
  } catch {
    /* next */
  }
  try {
    const cloud = await uploadCloudinary(dataUrl);
    if (cloud) return cloud;
  } catch {
    /* next */
  }
  try {
    const fb = await uploadFirebase(userId, dataUrl, index);
    if (fb) return fb;
  } catch {
    /* next */
  }
  return dataUrl;
}
