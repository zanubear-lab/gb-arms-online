
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#f4f6fa",
      padding: "25px",
      fontFamily: "Arial"
    }}>
      <h1>GB-ARMS</h1>
      <h3>Green Bird College – Mwanga</h3>
      <p>Academic Results Management System</p>

      <hr />

      <h2>HOD Dashboard</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "15px"
      }}>
        {[
          "Students",
          "Results",
          "Examinations",
          "Supplementaries",
          "Reports",
          "Performance"
        ].map(item => (
          <div key={item} style={{
            background: "white",
            padding: "25px 12px",
            borderRadius: "12px",
            textAlign: "center",
            fontWeight: "bold"
          }}>
            {item}
          </div>
        ))}
      </div>

      <p style={{marginTop: "35px", color: "#666"}}>
        Green Bird College Academic Management
      </p>
    </main>
  );
}
