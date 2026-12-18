import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, AnimatePresence } from "motion/react";
import { Check, ArrowRight } from "lucide-react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260601_110537_3a579fa0-7bbc-4d94-9d25-0e816c7840f5.mp4";
const PLATFORMS = ["Instagram", "Facebook", "YouTube"];
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* true once the login popup (#authScreen) is closed */
function usePopupClosed() {
  const get = () => {
    const a = document.getElementById("authScreen");
    return !a || a.hidden;
  };
  const [closed, setClosed] = useState(get);
  useEffect(() => {
    const a = document.getElementById("authScreen");
    if (!a) return;
    const mo = new MutationObserver(() => setClosed(a.hidden));
    mo.observe(a, { attributes: true, attributeFilter: ["hidden"] });
    return () => mo.disconnect();
  }, []);
  return closed;
}

function useTypewriter(text, speed = 38, startDelay = 600, enabled = true) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    if (reduced()) { setDisplayed(text); setDone(true); return; }
    let interval, i = 0;
    const t = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(interval); setDone(true); }
      }, speed);
    }, startDelay);
    return () => { clearTimeout(t); clearInterval(interval); };
  }, [text, speed, startDelay, enabled]);
  return { displayed, done };
}

function Background() {
  const videoRef = useRef(null);
  const boxRef = useRef(null);
  const focusRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let prevX = null, target = 0, seeking = false;
    const apply = () => { seeking = true; video.currentTime = target; };
    const onMove = (e) => {
      if (window.innerWidth < 1024) return;
      // focus spotlight follows the cursor
      const box = boxRef.current, f = focusRef.current;
      if (box && f) {
        const r = box.getBoundingClientRect();
        f.style.setProperty("--fx", e.clientX - r.left + "px");
        f.style.setProperty("--fy", e.clientY - r.top + "px");
      }
      if (!video.duration || reduced()) return;
      if (prevX === null) { prevX = e.clientX; target = video.currentTime; return; }
      const delta = e.clientX - prevX;
      prevX = e.clientX;
      target = Math.min(Math.max(target + (delta / window.innerWidth) * 0.8 * video.duration, 0), video.duration);
      if (!seeking) apply();
    };
    const onSeeked = () => { seeking = false; if (Math.abs(video.currentTime - target) > 0.01) apply(); };
    window.addEventListener("mousemove", onMove);
    video.addEventListener("seeked", onSeeked);
    return () => { window.removeEventListener("mousemove", onMove); video.removeEventListener("seeked", onSeeked); };
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (v && window.innerWidth < 1024 && !reduced()) { v.autoplay = true; v.play().catch(() => {}); }
  }, []);

  return (
    <div ref={boxRef} className="order-last lg:order-none relative lg:absolute lg:inset-0 lg:z-0 overflow-hidden pointer-events-none w-full aspect-square md:aspect-video lg:aspect-auto lg:h-full bg-neutral-50 lg:bg-transparent">
      <video ref={videoRef} src={VIDEO_URL} muted playsInline preload="auto" aria-hidden="true"
        className="w-full h-full object-cover object-right lg:object-right-bottom" />
      {/* blurred veil with a clear hole under the cursor = focus follows the pointer */}
      <div ref={focusRef} aria-hidden="true" className="hidden lg:block absolute inset-0"
        style={{ "--fx": "70%", "--fy": "50%", background: "rgba(255,255,255,.28)", backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)",
          WebkitMaskImage: "radial-gradient(circle 230px at var(--fx) var(--fy), transparent 0, rgba(0,0,0,.35) 55%, #000 100%)",
          maskImage: "radial-gradient(circle 230px at var(--fx) var(--fy), transparent 0, rgba(0,0,0,.35) 55%, #000 100%)" }} />
    </div>
  );
}

function Hero() {
  const popupClosed = usePopupClosed();
  const { displayed, done } = useTypewriter("Your Social World,\nSimplified.", 38, 500, popupClosed);
  const [picked, setPicked] = useState([]);
  const toggle = (n) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const go = () => { if (typeof window.openAuth === "function") window.openAuth("login"); };

  return (
    <div className="relative bg-white text-neutral-900 font-sans selection:bg-[#EAECE9] selection:text-[#1C2E1E] antialiased overflow-x-hidden flex flex-col lg:block lg:min-h-screen">
      <Background />
      <div className="relative z-10 flex flex-col order-first lg:order-none w-full bg-white lg:bg-transparent pb-8 lg:pb-0 lg:min-h-screen">
        <main id="spade-hero" className="w-full max-w-7xl mx-auto px-6 pt-28 pb-12 flex-1 flex flex-col justify-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={popupClosed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-medium text-[#738273] mb-4">A smarter social experience</p>
            <h1 aria-label="Your Social World, Simplified." className="text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight text-black leading-[1.08] mb-8 select-none w-full whitespace-pre-wrap">
              {displayed}
              {!done && <span className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] animate-blink" />}
            </h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={popupClosed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <p className="text-lg md:text-xl text-[#5A635A] leading-relaxed font-normal mb-14 max-w-2xl">
              Bring your social media presence into one simple, modern and easy-to-use experience. <br /> Everything you need, in one place.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={popupClosed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <h2 className="text-2xl font-medium tracking-tight mb-2">Which platforms do you use?</h2>
            <p className="opacity-85 text-[#738273] mb-8">Select all that apply</p>
            <div className="flex flex-wrap gap-3 mb-8">
              {PLATFORMS.map((n) => {
                const on = picked.includes(n);
                return (
                  <motion.button key={n} type="button" aria-pressed={on} onClick={() => toggle(n)} whileTap={{ scale: 0.96 }}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-base font-medium cursor-pointer transition-colors ${on ? "bg-[#1C2E1E] text-white shadow-md shadow-emerald-950/5 transform" : "pill-off bg-white text-[#1C2E1E] border border-[#F1F3F1] hover:bg-[#F1F3F1]/55"}`}>
                    {on && (
                      <motion.span initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="inline-flex">
                        <Check size={16} strokeWidth={3} />
                      </motion.span>
                    )}
                    {n}
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              {picked.length === 0 ? (
                <motion.p key="e" initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} exit={{ opacity: 0 }} className="italic text-xs">
                  Please click to select platforms above.
                </motion.p>
              ) : (
                <motion.div key="a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }} className="overflow-hidden max-w-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FAFBF9] border border-[#F1F3F1] rounded-2xl px-5 py-4">
                    <span className="text-sm text-[#1C2E1E]">Ready to explore: {picked.join(", ")}</span>
                    <button type="button" onClick={go} className="inline-flex items-center gap-1.5 text-[#4D6D47] uppercase text-xs font-medium cursor-pointer hover:opacity-70 transition-opacity bg-transparent border-0">
                      Let's Go <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </div>
  );
}

const root = document.getElementById("hero-root");
if (root) createRoot(root).render(<Hero />);
