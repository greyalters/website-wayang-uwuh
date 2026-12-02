"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { del } from "@vercel/blob";
import { COOKIE, buatSesi, cekLogin, isAdmin } from "@/lib/auth";
import { ubahProduk, hapusProduk } from "@/lib/produk";

export async function login(_state, form) {
  const ok = cekLogin(String(form.get("username") || ""), String(form.get("password") || ""));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 800)); // perlambat tebakan password
    return { error: "Username atau password salah." };
  }
  const s = buatSesi();
  (await cookies()).set(COOKIE, s.nilai, {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: s.maxAge,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/admin/login");
}

function segarkan(slug) {
  revalidatePath("/katalog");
  if (slug) revalidatePath(`/katalog/${slug}`);
  revalidatePath("/admin");
}

export async function simpan(_state, form) {
  if (!(await isAdmin())) redirect("/admin/login");
  const id = Number(form.get("id"));
  const harga = String(form.get("harga") || "").trim();
  const terjual = form.get("terjual") === "on";
  try {
    const p = await ubahProduk(id, { harga, terjual });
    segarkan(p.slug);
    return { ok: "Tersimpan ✓" };
  } catch (e) {
    return { error: "Gagal menyimpan: " + (e.message || e) };
  }
}

export async function hapus(form) {
  if (!(await isAdmin())) redirect("/admin/login");
  const p = await hapusProduk(Number(form.get("id")));
  if (p?.foto?.includes("blob.vercel-storage.com")) {
    try { await del(p.foto); } catch (e) { console.error("Gagal hapus foto", e); }
  }
  segarkan(p?.slug);
}
