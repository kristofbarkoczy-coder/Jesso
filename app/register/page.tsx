"use client";

import { useState } from "react";
import { supabase } from "../../../lib/supabase";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleRegister() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage(
      "Sikeres regisztráció! Ellenőrizd az emailedet."
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "24px",
      }}
    >
      <h1>Regisztráció</h1>

      <div
        style={{
          marginTop: "20px",
          background: "#1e293b",
          padding: "20px",
          borderRadius: "16px",
        }}
      >
        <p>Email</p>

        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          placeholder="email@example.com"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "8px",
          }}
        />

        <p style={{ marginTop: "16px" }}>
          Jelszó
        </p>

        <input
          type="password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          placeholder="Minimum 6 karakter"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "8px",
          }}
        />

        <button
          onClick={handleRegister}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            borderRadius: "8px",
            background: "#2563eb",
            color: "white",
            border: "none",
          }}
        >
          Regisztráció
        </button>

        <p style={{ marginTop: "16px" }}>
          {message}
        </p>
      </div>
    </main>
  );
}
