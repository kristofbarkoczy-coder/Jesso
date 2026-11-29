export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "40px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "20px" }}>
        Jesso
      </h1>

      <p style={{ fontSize: "1.2rem", marginBottom: "30px" }}>
        Üdvözöl a Jesso produktivitási rendszer.
      </p>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          maxWidth: "600px",
        }}
      >
        <h2>Fő funkciók</h2>

        <ul>
          <li>✅ Teendőlista</li>
          <li>✅ Naptár</li>
          <li>✅ Supabase mentés</li>
          <li>✅ Mobilbarát felület</li>
          <li>✅ Felhasználói fiókok</li>
        </ul>
      </div>
    </main>
  );
}
