"use client";

import { useEffect, useState } from "react";

/* ---------------- CONFETTI PIECES ---------------- */
function Confetti({ big = false }: { big?: boolean }) {
  const count = big ? 120 : 60;
  const colors = ["#f94144", "#f3722c", "#f9c74f", "#90be6d", "#577590"];

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 0,
      }}
    >
      {Array.from({ length: count }).map((_, i) => {
        const size = Math.random() * 8 + 6;
        const isCircle = Math.random() > 0.5;

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${Math.random() * 100}%`,
              top: "-10%",
              width: size,
              height: size,
              backgroundColor:
                colors[Math.floor(Math.random() * colors.length)],
              borderRadius: isCircle ? "50%" : "2px",
              animation: `confettiFall ${
                big ? 4 : 8
              }s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        );
      })}

      <style>{`
        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0.9;
          }
        }
      `}</style>
    </div>
  );
}

/* ---------------- ODOMETER DIGIT ---------------- */
function RollingDigit({ value }: { value: number }) {
  return (
    <div
      style={{
        height: 48,
        width: 32,
        overflow: "hidden",
        background: "#111",
        color: "#fff",
        borderRadius: 6,
        fontSize: "1.5rem",
        fontWeight: "bold",
        textAlign: "center",
      }}
    >
      <div
        style={{
          transform: `translateY(-${value * 48}px)`,
          transition: "transform 0.6s ease-in-out",
        }}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{ height: 48, lineHeight: "48px" }}
          >
            {i}
          </div>
        ))}
      </div>
    </div>
  );
}

function TimeBlock({ value }: { value: number }) {
  const tens = Math.floor(value / 10);
  const ones = value % 10;

  return (
    <div style={{ display: "flex", gap: 4 }}>
      <RollingDigit value={tens} />
      <RollingDigit value={ones} />
    </div>
  );
}

/* ================= MAIN PAGE ================= */
export default function Home() {
  // 4 Jan, 12:00 AM IST
  const targetTime = new Date("2026-01-04T00:00:00+05:30").getTime();

  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(0);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<
    { name: string; message: string }[]
  >([]);
  const [showWishes, setShowWishes] = useState(false);

  // Hydration-safe mount
  useEffect(() => {
    setMounted(true);
    setNow(Date.now());
  }, []);

  // Tick every second
  useEffect(() => {
    if (!mounted) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [mounted]);

  if (!mounted) return null;

  const diff = targetTime - now;
  const isBirthday = diff <= 0;

  const hours = Math.max(Math.floor(diff / (1000 * 60 * 60)), 0);
  const minutes = Math.max(Math.floor((diff / (1000 * 60)) % 60), 0);
  const seconds = Math.max(Math.floor((diff / 1000) % 60), 0);

  const addWish = () => {
    if (!name || !message) return;
    setWishes([...wishes, { name, message }]);
    setName("");
    setMessage("");
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background: isBirthday
          ? "linear-gradient(135deg, #fde2e4, #e0f4ff)"
          : "linear-gradient(135deg, #fff1f6, #fef6ff)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        textAlign: "center",
      }}
    >
      {/* Confetti */}
      <Confetti big={isBirthday} />

      {!isBirthday ? (
        <>
          <h1 style={{ marginBottom: 20 }}>
            🎀 Saanvika turns <strong>ONE</strong> in… 🎀
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 12,
            }}
          >
            <TimeBlock value={hours} />
            <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>:</span>
            <TimeBlock value={minutes} />
            <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>:</span>
            <TimeBlock value={seconds} />
          </div>

          <p style={{ color: "#666" }}>
            Come back at midnight to celebrate 💖
          </p>
        </>
      ) : (
        <>
          <h1 style={{ fontSize: "2.6rem" }}>
            🎉 Happy 1st Birthday, Saanvika! 🎂
          </h1>
          <p>One year of love, laughter, and tiny miracles ✨</p>
        </>
      )}

      {/* Wishes */}
      <section
        style={{
          marginTop: 40,
          width: "100%",
          maxWidth: 420,
          background: "#ffffffdd",
          padding: 20,
          borderRadius: 14,
        }}
      >
        <h3>💌 Leave a Birthday Wish</h3>

        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <textarea
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{
            width: "100%",
            padding: 10,
            marginTop: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={addWish}
          style={{
            marginTop: 12,
            padding: "10px 18px",
            borderRadius: 10,
            border: "none",
            backgroundColor: "#f5c4d8",
            cursor: "pointer",
            fontSize: 16,
          }}
        >
          Send Wish 💖
        </button>

        {wishes.length > 0 && (
          <>
            <button
              onClick={() => setShowWishes(!showWishes)}
              style={{
                marginTop: 16,
                background: "none",
                border: "none",
                color: "#555",
                cursor: "pointer",
              }}
            >
              {showWishes ? "Hide Wishes ▲" : "See Wishes ▼"}
            </button>

            {showWishes && (
              <div style={{ marginTop: 12, textAlign: "left" }}>
                {wishes.map((w, i) => (
                  <p key={i}>
                    <strong>{w.name}</strong>: {w.message}
                  </p>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
