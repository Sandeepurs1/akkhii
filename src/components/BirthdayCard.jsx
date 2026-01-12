import Header from "./Header";

export default function BirthdayCard() {
  return (
    <div
      style={{
        background: "white",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        maxWidth: "420px",
        margin: "auto",
      }}
    >
      <Header />
    </div>
  );
}
