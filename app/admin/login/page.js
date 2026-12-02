import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import FormLogin from "./FormLogin";

export const dynamic = "force-dynamic";

export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="admin-login">
      <h1 className="admin-judul">Masuk Admin</h1>
      <FormLogin />
    </div>
  );
}
