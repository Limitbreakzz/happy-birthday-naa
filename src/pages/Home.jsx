import React, { useMemo, useRef, useState } from "react";

/**
 * Mobile-first Happy Birthday single-page app (no external libs).
 * - Fullscreen hero greeting
 * - Tap to blow out candles on a cake
 * - Gift box surprise card
 * - Memory carousel with swipe left/right
 *
 * Tip: Replace the photos array with your own image URLs.
 */
export default function HappyBirthdayApp() {
  const [name, setName] = useState("เนย");
  const [candlesLit, setCandlesLit] = useState(true);
  const [giftOpen, setGiftOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const photos = useMemo(
    () => [
      {
        src:
          "/img/1.jpg",
      },
      {
        src:
          "/img/2.png",
      },
      {
        src:
          "/img/3.png",
      },
    ],
    []
  );

  // Swipe handlers for carousel
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
  };
  const onTouchEnd = (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = t.clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 30) {
      if (dx < 0) next();
      else prev();
    }
  };

  const next = () => setIdx((i) => (i + 1) % photos.length);
  const prev = () => setIdx((i) => (i - 1 + photos.length) % photos.length);

  return (
    <div style={styles.page}>
      <style>{css}</style>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.card}>
          <div style={styles.title}>Happy Birthday Naa</div>
          <div style={styles.subtitle}>ถึง: {name}</div>
          <input
            aria-label="ชื่อผู้รับ"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="พิมพ์ชื่อผู้รับที่นี่"
            style={styles.input}
          />
          <p style={styles.note}>ขอให้มีความสุข สดใส สมหวังกับทุกอย่างที่วางแผนไว้นะเว้ย</p>
          <a href="#cake" style={styles.primaryBtn}>ไปเป่าเทียน 🎂</a>
        </div>
      </section>

      {/* CAKE */}
      <section id="cake" style={styles.section}>
        <h2 style={styles.h2}>🎂 เป่าเทียนวันเกิด</h2>
        <div style={styles.cakeWrap}>
          <Cake candlesLit={candlesLit} />
        </div>
        <button
          onClick={() => setCandlesLit(false)}
          style={{ ...styles.primaryBtn, marginTop: 12 }}
          aria-label="เป่าเทียน"
        >
          เป่าเทียน
        </button>
        {!candlesLit && (
          <div className="confetti-area">
            {Array.from({ length: 60 }).map((_, i) => (
              <span key={i} className="confetti" />
            ))}
          </div>
        )}
        <p style={styles.helper}>เป่าเทียนตรงนี้เว้ยย</p>
      </section>

      {/* GIFT */}
      <section style={styles.section}>
        <h2 style={styles.h2}>อะไรหว้า</h2>
        <div style={styles.giftArea}>
          <div
            className={`gift ${giftOpen ? "open" : ""}`}
            onClick={() => setGiftOpen((v) => !v)}
            role="button"
            aria-label="เปิดกล่องของขวัญ"
          >
            <div className="lid" />
            <div className="box" />
            <div className="ribbon" />
          </div>
          {giftOpen && (
            <div style={styles.cardMsg}>
              <h3 style={{ margin: 0 }}>สุขสันต์วันเกิด {name} </h3>
              <p style={{ margin: 0, opacity: 0.9 }}>
                ขอให้ในทุกๆวันเป็นวันที่ดี อะไรที่ขอไว้ขอให้เป็นจริง ปีหน้าติดมหาลัยชัววว
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CAROUSEL */}
      <section style={{ ...styles.section, paddingBottom: 32 }}>
        <h2 style={styles.h2}></h2>
        <div
          style={styles.carousel}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img
            src={photos[idx].src}
            alt={photos[idx].caption}
            style={styles.photo}
            draggable={false}
          />
          <div style={styles.caption}>{photos[idx].caption}</div>
          <div style={styles.carouselCtrls}>
            <button onClick={prev} style={styles.secondaryBtn} aria-label="ก่อนหน้า">
              ◀
            </button>
            <span style={{ fontSize: 14 }}>{idx + 1} / {photos.length}</span>
            <button onClick={next} style={styles.secondaryBtn} aria-label="ถัดไป">
              ▶
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>❤️ {name}</footer>
    </div>
  );
}

function Cake({ candlesLit }) {
  return (
    <div className="cake">
      <div className="plate" />
      <div className="layer bottom" />
      <div className="layer middle" />
      <div className="layer top" />
      <div className="candle-group">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="candle">
            {candlesLit && <span className="flame" />}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, 'Noto Sans Thai', sans-serif",
    color: "#1f2937",
    background: "linear-gradient(180deg,#fffaf0,#fce7f3 60%, #EDEDED)",
    minHeight: "100vh",
    overflowX: "hidden",
  },
  hero: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px 16px 16px",
    minHeight: "85vh",
    textAlign: "center",
  },
  card: {
    width: "100%",
    maxWidth: 520,
    background: "rgba(255,255,255,0.7)",
    borderRadius: 24,
    padding: 20,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    backdropFilter: "blur(6px)",
  },
  title: { fontSize: 28, fontWeight: 800 },
  subtitle: { fontSize: 18, marginTop: 4, opacity: 0.9 },
  input: {
    marginTop: 12,
    width: "100%",
    fontSize: 16,
    padding: "12px 14px",
    borderRadius: 14,
    border: "1px solid #e5e7eb",
    outline: "none",
  },
  note: { marginTop: 12, fontSize: 14, opacity: 0.9 },
  primaryBtn: {
    display: "inline-block",
    background: "#FDB5D7",
    color: "white",
    padding: "12px 16px",
    borderRadius: 999,
    textDecoration: "none",
    fontWeight: 700,
    marginTop: 16,
    border: "none",
  },
  secondaryBtn: {
    border: "1px solid #c7d2fe",
    background: "white",
    padding: "8px 10px",
    borderRadius: 10,
  },
  section: { padding: "24px 16px" },
  h2: { fontSize: 22, margin: 0, marginBottom: 14 },
  cakeWrap: { display: "flex", justifyContent: "center", marginTop: 8 },
  giftArea: { display: "grid", justifyItems: "center", gap: 16, marginTop: 8 },
  cardMsg: {
    maxWidth: 520,
    background: "#ffffff",
    borderRadius: 18,
    padding: 14,
    boxShadow: "0 6px 20px rgba(0,0,0,0.07)",
    textAlign: "center",
  },
  carousel: {
    position: "relative",
    maxWidth: 520,
    margin: "0 auto",
    background: "rgba(255,255,255,0.65)",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
  },
  photo: { width: "100%", height: 280, objectFit: "cover", display: "block" },
  caption: { padding: 12, fontSize: 14 },
  carouselCtrls: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 12px 14px",
  },
  helper: { fontSize: 12, opacity: 0.75, marginTop: 6 },
  footer: {
    textAlign: "center",
    fontSize: 12,
    padding: 16,
    opacity: 0.7,
  },
};

const css = `
/* Confetti */
.confetti-area { position: relative; width: 100%; height: 0; }
.confetti {
  position: fixed; top: -10px; left: 50vw; width: 8px; height: 12px;
  background: hsl(var(--h, 340), 90%, 60%);
  animation: fall var(--d, 3s) linear forwards;
  transform: translateX(var(--x, 0));
  border-radius: 2px;
}
.confetti:nth-child(odd) { background: hsl(var(--h, 210), 90%, 55%); }
.confetti:nth-child(3n) { background: hsl(var(--h, 50), 95%, 55%); }
.confetti:nth-child(n) { --x: calc((50 - (var(--i, 30))) * 1vw); --d: calc(2.5s + (var(--i, 30)) * 30ms) }
@keyframes fall { to { transform: translateY(100vh) translateX(var(--x, 0)) rotate(680deg); opacity: 0; } }

/* Cake */
.cake { position: relative; width: 220px; height: 200px; }
.plate { position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 240px; height: 20px; background: #d1d5db; border-radius: 12px; box-shadow: inset 0 2px 0 #e5e7eb; }
.layer { position: absolute; left: 50%; transform: translateX(-50%); width: 220px; height: 50px; background: #fde68a; border-radius: 14px; box-shadow: 0 8px 0 rgba(0,0,0,0.05) inset; }
.layer.bottom { bottom: 22px; }
.layer.middle { bottom: 72px; background: #fca5a5; }
.layer.top { bottom: 122px; background: #86efac; height: 44px; }
.candle-group { position: absolute; bottom: 170px; left: 0; right: 0; display: flex; justify-content: center; gap: 10px; }
.candle { width: 10px; height: 28px; background: repeating-linear-gradient(90deg,#fecaca 0 5px,#bfdbfe 5px 10px); border-radius: 3px; position: relative; }
.flame { position: absolute; top: -14px; left: 50%; transform: translateX(-50%); width: 10px; height: 14px; background: radial-gradient(ellipse at center, #fde68a 30%, #f59e0b 60%, transparent 70%); border-radius: 50% 50% 50% 50%; animation: flicker .6s infinite alternate; filter: blur(.2px); }
@keyframes flicker { from { transform: translateX(-50%) scale(1); } to { transform: translateX(-48%) scale(1.08); } }

/* Gift */
.gift { position: relative; width: 140px; height: 120px; cursor: pointer; }
.gift .box { position: absolute; bottom: 0; width: 100%; height: 85px; background: #60a5fa; border-radius: 12px; box-shadow: 0 8px 20px rgba(0,0,0,0.1); }
.gift .lid { position: absolute; top: 0; left: 0; width: 100%; height: 34px; background: #3b82f6; border-radius: 10px; transform-origin: left bottom; transition: transform .4s ease; box-shadow: 0 6px 14px rgba(0,0,0,0.15); }
.gift.open .lid { transform: rotate(-18deg) translateY(-10px); }
.gift .ribbon { position: absolute; left: 50%; transform: translateX(-50%); width: 16px; height: 120px; background: #eef2ff; border-radius: 8px; }
`;
