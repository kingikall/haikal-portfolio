"use client";
import { useActionState, useState } from "react";
import { login } from "../actions";
export default function Login() {
  const [error, submit, pending] = useActionState(login, "");
  const [show, toggle] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <form action={submit} className="ha-panel">
      <small>Akses pribadi</small>
      <h1>
        Masuk<span>.</span>
      </h1>
      <label htmlFor="admin-email">Email admin</label>
      <input
        id="admin-email"
        name="email"
        type="email"
        placeholder="nama@email.com"
        autoComplete="username"
        maxLength={320}
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <label htmlFor="admin-pass">Kata sandi</label>
      <div className="r-field">
        <input
          id="admin-pass"
          name="password"
          type={show ? "text" : "password"}
          placeholder="Masukkan kata sandi"
          autoComplete="current-password"
          maxLength={4096}
          required
        />
        <button
          type="button"
          aria-label={show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
          onClick={() => toggle(!show)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 12Q12 -3 22 12Q12 27 2 12Z" />
            <circle cx="12" cy="12" r="3" />
            {show && <path d="M3 3L21 21" />}
          </svg>
        </button>
      </div>
      <p role="alert">{pending ? "" : error}</p>
      <button type="submit" disabled={pending} onClick={() => toggle(false)}>
        {pending ? "Memeriksa…" : "Masuk ke admin"}
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M5 19 19 5 M6 5h13v13" />
        </svg>
      </button>
    </form>
  );
}
