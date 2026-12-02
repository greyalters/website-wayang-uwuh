"use client";
import { useActionState } from "react";
import { simpan, hapus } from "./actions";

export default function BarisProduk({ p }) {
  const [state, action, pending] = useActionState(simpan, null);
  return (
    <div className="admin-baris">
      <form action={action} className="admin-edit">
        <input type="hidden" name="id" value={p.id} />
        <label>Harga (Rp)
          <input name="harga" defaultValue={p.harga ?? ""} inputMode="numeric" placeholder="contoh: 350000" />
        </label>
        <label className="admin-cek">
          <input type="checkbox" name="terjual" defaultChecked={!!p.terjual} /> Terjual
        </label>
        <button type="submit" disabled={pending}>{pending ? "Menyimpan..." : "Simpan"}</button>
        {state?.ok && <span className="admin-ok">{state.ok}</span>}
        {state?.error && <span className="admin-error">{state.error}</span>}
      </form>
      <form
        action={hapus}
        onSubmit={(e) => { if (!confirm(`Hapus "${p.nama}" dari katalog? Ini tidak bisa dibatalkan.`)) e.preventDefault(); }}
      >
        <input type="hidden" name="id" value={p.id} />
        <button type="submit" className="admin-btn-hapus">Hapus</button>
      </form>
    </div>
  );
}
