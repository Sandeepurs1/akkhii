import FloatingHearts from "../components/FloatingHearts";
import BirthdayCard from "../components/BirthdayCard";
import PhotoGallery from "../components/PhotoGallery";

export default function BirthdayPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        padding: "20px",
        background: "linear-gradient(135deg, #6a5cff, #4facfe)",
      }}
    >
      {/* Background animation */}
      <FloatingHearts />

      {/* Main content */}
      <div
        style={{
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          alignItems: "center",
        }}
      >
        <BirthdayCard />
        <PhotoGallery />
      </div>
    </div>
  );
}
