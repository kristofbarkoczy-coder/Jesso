export default function LoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "24px",
      }}
    >
      <h1>Bejelentkezés</h1>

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
          placeholder="email@example.com"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "8px",
          }}
        />

        <p style={{ marginTop: "16px" }}>Jelszó</p>

        <input
          type="password"
          placeholder="********"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            marginTop: "8px",
          }}
        />

        <button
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
          Belépés
        </button>
      </div>
    </main>
  );
}
