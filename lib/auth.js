import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

// Akun admin tunggal untuk Pak Iskandar. Username & password diatur lewat
// Environment Variables di Vercel: ADMIN_USERNAME dan ADMIN_PASSWORD.
// Cookie sesi ditandatangani dengan password, jadi mengganti password
// otomatis mengeluarkan semua perangkat yang sedang login.
export const COOKIE = "wu_admin";
const UMUR_DETIK = 60 * 60 * 24 * 30; // 30 hari

function tanda(isi) {
  return createHmac("sha256", process.env.ADMIN_PASSWORD || "").update(isi).digest("hex");
}

function samaPersis(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && timingSafeEqual(x, y);
}

export function cekLogin(username, password) {
  const u = process.env.ADMIN_USERNAME, p = process.env.ADMIN_PASSWORD;
  if (!u || !p) return false;
  return samaPersis(username, u) & samaPersis(password, p) ? true : false;
}

export function buatSesi() {
  const kedaluwarsa = Date.now() + UMUR_DETIK * 1000;
  const isi = `${process.env.ADMIN_USERNAME}.${kedaluwarsa}`;
  return { nilai: `${kedaluwarsa}.${tanda(isi)}`, maxAge: UMUR_DETIK };
}

export async function isAdmin() {
  if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) return false;
  const v = (await cookies()).get(COOKIE)?.value;
  if (!v) return false;
  const [kedaluwarsa, sig] = v.split(".");
  if (!kedaluwarsa || !sig || Number(kedaluwarsa) < Date.now()) return false;
  return samaPersis(sig, tanda(`${process.env.ADMIN_USERNAME}.${kedaluwarsa}`));
}
