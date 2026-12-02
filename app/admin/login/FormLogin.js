"use client";
import { useActionState } from "react";
import { login } from "../actions";

export default function FormLogin() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="admin-form">
      <label>Username<input name="username" autoComplete="username" required /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
      {state?.error && <p className="admin-error">{state.error}</p>}
      <button type="submit" disabled={pending}>{pending ? "Memeriksa..." : "Masuk"}</button>
    </form>
  );
}
