// Shared heavenly look for the home, private, premium and success pages.
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="hv">
      <style>{css}</style>
      <div className="hv-sky" />
      <div className="hv-beam b1" />
      <div className="hv-beam b2" />
      <div className="hv-beam b3" />
      <div className="hv-cloud k1" />
      <div className="hv-cloud k2" />
      <div className="hv-cloud k3" />
      <div className="hv-wrap">{children}</div>
    </main>
  );
}

const css = `
.hv { position: relative; min-height: 100vh; overflow: hidden; font-family: "Hiragino Sans", "Noto Sans JP", sans-serif; color: #3d2f12; }
.hv-sky { position: fixed; inset: 0; background: linear-gradient(180deg, #2f2c72 0%, #7b6fb8 30%, #e9b9a8 58%, #ffe7bf 80%, #fff6e2 100%); }
.hv-beam { position: fixed; top: -20%; width: 140px; height: 150vh; transform-origin: top center; filter: blur(12px); mix-blend-mode: screen;
  background: linear-gradient(180deg, rgba(255,250,225,.7), rgba(255,240,190,0)); animation: hv-pulse 6s ease-in-out infinite; }
.b1 { left: 30%; transform: rotate(18deg); } .b2 { left: 50%; transform: rotate(0deg); animation-delay: -2s; } .b3 { left: 68%; transform: rotate(-18deg); animation-delay: -4s; }
.hv-cloud { position: fixed; border-radius: 50%; filter: blur(8px); background: radial-gradient(ellipse, rgba(255,255,255,.95) 0%, rgba(255,255,255,.6) 40%, rgba(255,255,255,0) 70%); }
.k1 { width: 560px; height: 190px; left: -180px; top: 15%; animation: hv-drift 26s ease-in-out infinite alternate; }
.k2 { width: 520px; height: 180px; right: -160px; top: 40%; animation: hv-drift 30s ease-in-out infinite alternate-reverse; }
.k3 { width: 800px; height: 240px; left: 20%; bottom: -120px; animation: hv-drift 24s ease-in-out infinite alternate; }
.hv-wrap { position: relative; z-index: 1; max-width: 640px; margin: 0 auto; padding: 56px 18px 48px; display: flex; flex-direction: column; gap: 18px; }
.card { background: rgba(255,255,255,.35); border: 1px solid rgba(255,255,255,.7); border-radius: 18px; padding: 20px 22px;
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 8px 30px rgba(120,80,20,.18); }
.h1 { margin: 0; font-size: 26px; letter-spacing: .06em; color: #fff; text-shadow: 0 2px 12px rgba(60,40,120,.6); text-align: center; }
.lead { margin: 6px 0 0; text-align: center; color: #fff; text-shadow: 0 1px 6px rgba(60,40,120,.6); }
.h2 { margin: 0 0 10px; font-size: 17px; color: #5a4114; }
.p { margin: 6px 0; line-height: 1.7; }
.links { display: flex; flex-direction: column; gap: 10px; }
.link { display: block; padding: 12px 14px; border-radius: 12px; background: rgba(255,255,255,.55); border: 1px solid rgba(255,255,255,.85); color: #4a3510; text-decoration: none; font-weight: 600; }
.link:hover { background: rgba(255,255,255,.75); }
.price { font-size: 30px; font-weight: 800; color: #8a5a10; margin: 4px 0 12px; }
.btn { display: inline-block; padding: 11px 28px; border-radius: 999px; border: none; cursor: pointer; font-weight: 700; font-size: 15px; text-decoration: none;
  color: #3b2a05; background: linear-gradient(180deg, #ffeeb5, #dcaa44); box-shadow: 0 4px 16px rgba(217,165,60,.5); }
.btn.ghost { background: rgba(255,255,255,.4); box-shadow: none; border: 1px solid #dcaa44; }
.row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
.badge.yes { background: #ffe9a6; color: #6b4a08; } .badge.no { background: rgba(255,255,255,.6); color: #7a6438; }
.note { font-size: 12px; color: #7a6438; }
@keyframes hv-pulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
@keyframes hv-drift { from { translate: -40px 0; } to { translate: 50px 0; } }
@media (prefers-reduced-motion: reduce) { .hv * { animation: none !important; } }
`;
