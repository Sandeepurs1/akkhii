export default function FloatingHearts() {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              animation: `float ${6 + Math.random() * 6}s infinite`,
              fontSize: "24px",
            }}
          >
            🎉
          </div>
        ))}
  
        <style>{`
          @keyframes float {
            0% { transform: translateY(100vh); opacity: 0 }
            50% { opacity: 1 }
            100% { transform: translateY(-20vh); opacity: 0 }
          }
        `}</style>
      </div>
    );
  }
  