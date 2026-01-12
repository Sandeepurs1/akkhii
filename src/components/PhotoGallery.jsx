export default function PhotoGallery() {
    const photos = [
      "/photo1.png",
      "/photo2.jpg",
      "/photo3.png",
    ];
  
    return (
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#ffffff",
            marginBottom: "16px",
          }}
        >
          📸 Birthday Memories
        </h2>
  
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "15px",
          }}
        >
          {photos.map((src, index) => (
            <div
              key={index}
              style={{
                overflow: "hidden",
                borderRadius: "15px",
                boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
              }}
            >
              <img
                src={src}
                alt={`memory-${index}`}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  transition: "transform 0.4s",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.transform = "scale(1.1)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.transform = "scale(1)")
                }
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  