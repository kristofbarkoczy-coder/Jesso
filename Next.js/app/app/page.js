export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "24px"
      }}
    >
      <h1>Jesso</h1>

      <div
        style={{
          background: "#1e293b",
          padding: "16px",
          borderRadius: "12px",
          marginTop: "20px"
        }}
      >
        <h2>Mai feladatok</h2>
        <p>Nincs feladat.</p>
      </div>

      <div
        style={{
          background: "#1e293b",
          padding: "16px",
          borderRadius: "12px",
          marginTop: "20px"
        }}
      >
        <h2>Naptár</h2>
        <p>Nincs esemény.</p>
      </div>
    </main>
  );
}
