import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { semuaProduk } from "@/lib/produk";
import { logout } from "./actions";
import BarisProduk from "./BarisProduk";

export const dynamic = "force-dynamic";

export default async function Admin() {
  if (!(await isAdmin())) redirect("/admin/login");
  const produk = await semuaProduk();
  return (
    <div className="admin-wrap">
      <div className="admin-atas">
        <h1 className="admin-judul">Kelola Katalog</h1>
        <form action={logout}><button className="admin-btn-sekunder">Keluar</button></form>
      </div>
      <p className="admin-catatan">
        Ubah harga lalu klik <b>Simpan</b>. Centang <b>Terjual</b> bila wayang sudah laku.
        Produk baru tetap ditambahkan lewat Google Form.
      </p>
      {produk.length === 0 && <p>Belum ada produk.</p>}
      <div className="admin-list">
        {produk.map((p) => (
          <div key={p.id ?? p.slug} className="admin-item">
            <div className="admin-foto"><Image src={p.foto} alt={p.nama} fill sizes="96px" /></div>
            <div className="admin-info">
              <Link href={`/katalog/${p.slug}`} target="_blank" className="admin-nama">{p.nama}</Link>
              {p.golongan && <span className="admin-gol">{p.golongan}</span>}
              <BarisProduk p={p} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
