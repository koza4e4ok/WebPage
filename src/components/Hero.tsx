import { useEffect, useRef, useState } from "react";
import { ArrowRight, Terminal, Download, Cpu } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { useCountUp } from "../hooks/useCountUp";
import { playConfirm, playTick } from "../lib/audioEngine";
import { haptic } from "../hooks/useHaptic";
import { profile } from "../content/profile";

const NAME = profile.name.toUpperCase();
const CHAR_DELAY = 60; // ms per character

export function Hero() {
  const years = useCountUp(profile.yearsExperience, 1400);
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);
  const indexRef = useRef(0);

  useEffect(() => {
    // Small initial delay so the page paint settles before typing starts
    const start = setTimeout(() => {
      const id = setInterval(() => {
        indexRef.current += 1;
        setTyped(NAME.slice(0, indexRef.current));
        if (indexRef.current >= NAME.length) {
          clearInterval(id);
          setDone(true);
        }
      }, CHAR_DELAY);
      return () => clearInterval(id);
    }, 200);
    return () => clearTimeout(start);
  }, []);

  return (
    <section
      id="hero"
      className="w-full h-full flex-shrink-0 snap-start snap-always p-1 sm:p-2 md:p-4 lg:p-8 lg:max-xl:p-3 compact:p-2 flex items-center justify-center"
    >
      <div className="w-full max-w-6xl mx-auto h-full hero-card-pulse hacker-card p-3 sm:p-4 md:p-8 lg:p-12 laptop:py-5 flex flex-col justify-center relative z-10 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-12 items-center w-full min-h-0">

          {/* ── Left column ── */}
          <div className="relative z-10">

            {/* Mobile portrait + uptime — the desktop portrait column is hidden below lg */}
            <div className={`hero-item hero-item-1 lg:hidden [@media(max-height:500px)]:hidden ${profile.proofPoints.length > 0 ? "shortest:hidden" : ""} flex items-center gap-4 mb-5 short:mb-3`}>
              <div className="relative w-20 h-20 short:w-16 short:h-16 shrink-0 rounded-xl overflow-hidden border border-terminal-green/30 bg-white dark:bg-[#0a0a0a] shadow-[0_0_20px_rgba(0,255,65,0.12)]">
                <div className="absolute inset-0 bg-terminal-green/10 mix-blend-color z-10 pointer-events-none" />
                <img
                  src="/avatar.webp"
                  alt={`Portrait of ${profile.name}, ${profile.title}`}
                  width={80}
                  height={80}
                  decoding="async"
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-terminal-green/10 rounded-lg text-terminal-green border border-terminal-green/20">
                  <Cpu size={20} />
                </div>
                <div>
                  <div className="text-2xl font-terminal text-gray-900 dark:text-gray-200 leading-none">
                    {years}+ YEARS
                  </div>
                  <div className="text-xs text-gray-500 font-mono tracking-wider">UPTIME</div>
                </div>
              </div>
            </div>

            {/* Status badge */}
            <div className="hero-item hero-item-1 inline-flex items-center gap-2 px-2 py-0.5 sm:px-3 sm:py-1 bg-terminal-green/10 border border-terminal-green/30 rounded-full text-terminal-green text-[11px] sm:text-xs font-mono uppercase tracking-widest mb-3 short:mb-2 md:mb-8 laptop:mb-3">
              <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-terminal-green animate-pulse rounded-full" />
              {profile.statusBadge}
            </div>

            {/* Name — typed character by character, cursor blinks when done */}
            <h1 className="hero-item hero-item-2 text-[2.5rem] short:text-4xl sm:text-5xl md:text-6xl lg:max-xl:text-5xl compact:text-5xl font-terminal mb-2 sm:mb-3 md:mb-4 leading-none uppercase drop-shadow-[0_0_8px_rgba(0,255,65,0.3)]">
              {typed}
              <span
                aria-hidden="true"
                className={done ? "hero-cursor-blink" : "hero-cursor-solid"}
              >_</span>
            </h1>

            {/* Role, bio, CTAs — always in DOM, revealed by CSS class once name is done */}
            <div className={`hero-content-reveal ${done ? "hero-content-reveal--visible" : ""}`}>
              <h2 className="text-lg md:text-xl font-mono text-gray-800 dark:text-gray-300 font-bold mb-3 short:mb-2 sm:mb-4 md:mb-5 laptop:mb-3">
                {profile.title}
              </h2>

              <p className="text-sm md:text-base lg:max-xl:text-sm compact:text-sm text-gray-600 dark:text-gray-400 font-mono max-w-xl leading-relaxed short:leading-snug compact:leading-snug mb-6 short:mb-4 md:mb-8 laptop:mb-4">
                {profile.bio}
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 lg:max-xl:gap-2 lg:max-xl:text-xs font-mono">
                <MagneticButton
                  as="a"
                  href="#projects"
                  className="hacker-btn glitch-hover w-full sm:w-auto lg:max-xl:px-3"
                  onClick={() => { playConfirm(); haptic("confirm"); }}
                  onMouseEnter={() => { playTick(); haptic("tick"); }}
                >
                  <Terminal size={18} />
                  View Projects
                </MagneticButton>
                <MagneticButton
                  as="a"
                  href={`${import.meta.env.BASE_URL}${profile.cvPath}`}
                  download={profile.cvPath}
                  className="hacker-btn hacker-btn-alt glitch-hover w-full sm:w-auto lg:max-xl:px-3"
                  onClick={() => { playConfirm(); haptic("confirm"); }}
                  onMouseEnter={() => { playTick(); haptic("tick"); }}
                >
                  <Download size={18} />
                  Download CV
                </MagneticButton>
              </div>

              <a
                href="#personal"
                onClick={() => { playConfirm(); haptic("confirm"); }}
                className="flex items-center gap-3 mt-5 short:mt-3 laptop:mt-4 max-w-xl px-3 py-2 min-h-11 border border-terminal-green/30 rounded-lg bg-terminal-green/5 font-mono text-xs text-gray-700 dark:text-gray-300 hover:border-terminal-green transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green"
              >
                <span className="text-terminal-green font-bold shrink-0" aria-hidden="true">$ open</span>
                <span className="flex-1">{profile.personalProjectsTeaser}</span>
                <ArrowRight size={14} className="text-terminal-green shrink-0" aria-hidden="true" />
              </a>

              {profile.proofPoints.length > 0 && (
                <dl className="grid grid-cols-3 gap-3 sm:gap-6 mt-5 short:mt-3 md:mt-6 laptop:mt-4 max-w-xl">
                  {profile.proofPoints.slice(0, 3).map((point) => (
                    <div key={point.label} className="border-l-2 border-terminal-green/40 pl-3">
                      <dt className="sr-only">{point.label}</dt>
                      <dd className="text-2xl short:text-xl md:text-3xl font-terminal text-gray-900 dark:text-gray-200 leading-none">
                        {point.value}
                      </dd>
                      <dd aria-hidden="true" className="text-[11px] md:text-xs font-mono text-gray-500 leading-snug mt-1">
                        {point.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          {/* ── Right column: portrait ── */}
          <div className="hero-item hero-item-2 relative hidden lg:block">
            <div className="relative w-full max-w-[280px] lg:max-w-[400px] lg:max-xl:max-w-[300px] compact:max-w-[300px] mx-auto">
              <div className="absolute inset-0 bg-terminal-green/20 blur-[80px] rounded-full" />
              <div className="hacker-card p-2 relative z-10 bg-white dark:bg-[#050505]">
                <div className="w-full aspect-square rounded-lg overflow-hidden relative border border-terminal-green/20 bg-white dark:bg-[#0a0a0a]">
                  <div className="absolute inset-0 bg-terminal-green/10 mix-blend-color z-10 pointer-events-none" />
                  <img
                    src="/avatar.webp"
                    alt={`Portrait of ${profile.name}, ${profile.title}`}
                    width={400}
                    height={400}
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover grayscale contrast-125"
                  />
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 z-20 hacker-card px-6 py-4 flex items-center gap-4 bg-gray-50 dark:bg-[#0a0a0a]">
                <div className="p-3 bg-terminal-green/10 rounded-lg text-terminal-green border border-terminal-green/20">
                  <Cpu size={24} />
                </div>
                <div>
                  <div className="text-2xl font-terminal text-gray-900 dark:text-gray-200 glitch-hover">
                    {years}+ YEARS
                  </div>
                  <div className="text-xs text-gray-500 font-mono tracking-wider">UPTIME</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
