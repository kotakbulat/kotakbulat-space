import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectVisualProps {
  project: Project;
  variant?: "card" | "hero";
}

export function ProjectVisual({ project, variant = "card" }: ProjectVisualProps) {
  const heightClass = variant === "hero" ? "aspect-[16/9]" : "aspect-[16/10]";

  if (project.visualType === "mounting-bracket" && project.images?.[0]) {
    return (
      <div
        className={`relative ${heightClass} w-full overflow-hidden bg-[#f2f0eb] dark:bg-[#171b22]`}
      >
        <Image
          src={project.images[0].src}
          alt={project.images[0].alt}
          fill
          sizes={variant === "hero" ? "(max-width: 1024px) 100vw, 1100px" : "(max-width: 768px) 100vw, 420px"}
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
          priority={variant === "hero"}
        />
        <span className="absolute left-3 top-3 rounded-full border border-black/10 bg-white/85 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-700 backdrop-blur">
          CAD Export · 6061-T6
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden bg-[#11151b]`}
    >
      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
        <SchematicSvg type={project.visualType} />
      </div>
      <span className="pointer-events-none absolute right-3 top-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
        {project.index} / {project.category}
      </span>
    </div>
  );
}

function SchematicSvg({ type }: { type: Project["visualType"] }) {
  switch (type) {
    case "web-daw":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="daw-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#121722" />
              <stop offset="100%" stopColor="#0c0f15" />
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="url(#daw-bg)" />
          {/* Grid */}
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={i} x1={40 + i * 35} y1={52} x2={40 + i * 35} y2={265} stroke="#ffffff" strokeOpacity={i % 4 === 0 ? 0.14 : 0.05} />
          ))}
          {/* Top transport */}
          <rect x="40" y="24" width="560" height="22" rx="4" fill="#1a2130" stroke="#2c3548" />
          <circle cx="58" cy="35" r="4" fill="#F06440" />
          <circle cx="74" cy="35" r="4" fill="#5B8DEF" />
          <text x="92" y="39" fill="#9fb0c9" fontFamily="monospace" fontSize="10">128 BPM · C MINOR · PAT/SONG</text>
          {/* Step tracks */}
          {[
            { y: 66, color: "#F06440", steps: [0, 4, 8, 12, 14] },
            { y: 98, color: "#5B8DEF", steps: [4, 12] },
            { y: 130, color: "#34d399", steps: [0, 2, 4, 6, 8, 10, 11, 12, 14] },
            { y: 162, color: "#eab308", steps: [0, 3, 6, 10, 13] },
          ].map((row, idx) => (
            <g key={idx}>
              {Array.from({ length: 16 }).map((_, s) => (
                <rect
                  key={s}
                  x={44 + s * 35}
                  y={row.y}
                  width="27"
                  height="22"
                  rx="3"
                  fill={row.steps.includes(s) ? row.color : "#181e2a"}
                  fillOpacity={row.steps.includes(s) ? 0.92 : 1}
                  stroke="#ffffff"
                  strokeOpacity={row.steps.includes(s) ? 0.18 : 0.06}
                />
              ))}
            </g>
          ))}
          {/* Playhead */}
          <line x1="250" y1="52" x2="250" y2="265" stroke="#F06440" strokeWidth="2" />
          {/* Piano roll strip */}
          <rect x="40" y="200" width="560" height="62" rx="6" fill="#151b26" stroke="#283142" />
          <rect x="70" y="214" width="66" height="10" rx="2" fill="#5B8DEF" />
          <rect x="148" y="228" width="90" height="10" rx="2" fill="#5B8DEF" />
          <rect x="250" y="210" width="110" height="10" rx="2" fill="#F06440" />
          <rect x="372" y="236" width="84" height="10" rx="2" fill="#34d399" />
          <rect x="470" y="220" width="98" height="10" rx="2" fill="#5B8DEF" />
          {/* Device rack */}
          {["EQ3", "DRIVE", "FILTER", "CHORUS", "DELAY", "REVERB"].map((fx, i) => (
            <g key={fx} transform={`translate(${40 + i * 95}, 286)`}>
              <rect width="86" height="82" rx="6" fill="#161d29" stroke="#2b3446" />
              <text x="10" y="20" fill="#8d9db6" fontFamily="monospace" fontSize="9">{fx}</text>
              <circle cx="28" cy="50" r="11" fill="#0d1118" stroke={i === 0 ? "#F06440" : "#5B8DEF"} strokeWidth="2" />
              <line x1="28" y1="50" x2={28 + Math.cos(i - 1) * 7} y2={50 + Math.sin(i - 1) * 7} stroke="#fff" strokeWidth="2" />
              <circle cx="60" cy="50" r="11" fill="#0d1118" stroke="#475569" strokeWidth="2" />
              <line x1="60" y1="50" x2="64" y2="44" stroke="#fff" strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case "lip-reader":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0e141b" />
          {/* Corner reticle */}
          <g stroke="#5B8DEF" strokeWidth="2.5" fill="none">
            <path d="M120 110 L120 75 L155 75" />
            <path d="M520 110 L520 75 L485 75" />
            <path d="M120 270 L120 305 L155 305" />
            <path d="M520 270 L520 305 L485 305" />
          </g>
          {/* 88x88 ROI grid */}
          <rect x="200" y="102" width="240" height="176" rx="8" fill="#151f2b" stroke="#2c3f55" strokeDasharray="4 4" />
          {/* Lip contour */}
          <path d="M235 190 Q285 142 320 162 Q355 142 405 190 Q355 238 320 236 Q285 238 235 190 Z" fill="none" stroke="#F06440" strokeWidth="2.5" />
          <path d="M258 190 Q320 170 382 190 Q320 212 258 190 Z" fill="#F06440" fillOpacity="0.16" stroke="#5B8DEF" strokeWidth="1.8" />
          {/* Keypoints */}
          {[
            [235, 190], [262, 168], [292, 155], [320, 162], [348, 155], [378, 168], [405, 190],
            [378, 214], [348, 229], [320, 236], [292, 229], [262, 214],
            [258, 190], [290, 180], [320, 178], [350, 180], [382, 190], [350, 200], [320, 203], [290, 200],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="3" fill={i < 12 ? "#F06440" : "#5B8DEF"} />
          ))}
          {/* Telemetry pills */}
          <text x="128" y="346" fill="#9fb0c9" fontFamily="monospace" fontSize="11">ROI 88×88 · 25 FPS · AUDIO IGNORED</text>
          <text x="128" y="366" fill="#5B8DEF" fontFamily="monospace" fontSize="11">EN · ZH · JA · ID · FR · AR · RU</text>
          {/* MAR bar */}
          <rect x="442" y="336" width="76" height="8" rx="4" fill="#1e293b" />
          <rect x="442" y="336" width="52" height="8" rx="4" fill="#34d399" />
          <text x="442" y="366" fill="#34d399" fontFamily="monospace" fontSize="11">MAR 0.42</text>
        </svg>
      );

    case "quant-backtester":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d1318" />
          {/* Chart lines */}
          {[80, 140, 200, 260, 320].map((y) => (
            <line key={y} x1="48" y1={y} x2="592" y2={y} stroke="#ffffff" strokeOpacity="0.06" />
          ))}
          {/* Monte Carlo fan */}
          <path d="M48 270 Q200 245 340 190 T592 82 L592 225 Q420 235 280 258 T48 270 Z" fill="#5B8DEF" fillOpacity="0.12" />
          <path d="M48 270 Q200 240 340 175 T592 108" fill="none" stroke="#5B8DEF" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M48 270 Q220 252 360 220 T592 188" fill="none" stroke="#5B8DEF" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Primary equity curve */}
          <path d="M48 270 L102 258 L142 264 L188 226 L230 234 L274 196 L320 205 L366 154 L418 164 L472 118 L526 130 L592 94" fill="none" stroke="#34d399" strokeWidth="3" strokeLinejoin="round" />
          {/* Candlesticks */}
          {[
            [90, 290, 325, 298, 316, true],
            [125, 282, 318, 288, 305, false],
            [160, 276, 310, 280, 298, true],
            [195, 260, 295, 268, 284, true],
            [230, 268, 302, 275, 294, false],
            [265, 250, 288, 256, 276, true],
          ].map(([x, h, l, o, c, up], i) => (
            <g key={i}>
              <line x1={x as number} y1={h as number} x2={x as number} y2={l as number} stroke={up ? "#34d399" : "#F06440"} strokeWidth="1.5" />
              <rect x={(x as number) - 5} y={o as number} width="10" height={(c as number) - (o as number)} fill={up ? "#34d399" : "#F06440"} rx="1" />
            </g>
          ))}
          {/* KPI strip */}
          {[
            { label: "SHARPE", val: "2.14", c: "#34d399" },
            { label: "MAX DD", val: "-8.4%", c: "#F06440" },
            { label: "WIN RATE", val: "61.8%", c: "#5B8DEF" },
            { label: "MONTE CARLO", val: "1,000x", c: "#e2e8f0" },
          ].map((k, i) => (
            <g key={k.label} transform={`translate(${48 + i * 138}, 32)`}>
              <rect width="126" height="44" rx="6" fill="#141c24" stroke="#263240" />
              <text x="12" y="18" fill="#8293a8" fontFamily="monospace" fontSize="9">{k.label}</text>
              <text x="12" y="34" fill={k.c} fontFamily="monospace" fontSize="14" fontWeight="bold">{k.val}</text>
            </g>
          ))}
        </svg>
      );

    case "human-anatomy-3d":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d131d" />
          {/* Exploded isometric layer planes */}
          {[
            { x: 110, label: "SKELETON", color: "#e5e7eb" },
            { x: 215, label: "MUSCULAR", color: "#F06440" },
            { x: 320, label: "VASCULAR", color: "#ef4444" },
            { x: 425, label: "NERVOUS", color: "#eab308" },
            { x: 530, label: "SKIN", color: "#5B8DEF" },
          ].map((layer, i) => (
            <g key={layer.label} transform={`translate(${layer.x}, 200)`}>
              <polygon
                points="-36,-110 24,-130 36,105 -24,125"
                fill={layer.color}
                fillOpacity={0.09}
                stroke={layer.color}
                strokeOpacity={0.7}
                strokeWidth="1.5"
              />
              {/* Stylized silhouette core */}
              <circle cx="0" cy="-68" r="14" fill="none" stroke={layer.color} strokeWidth="2" />
              <line x1="0" y1="-54" x2="0" y2="30" stroke={layer.color} strokeWidth="2.5" />
              <line x1="-18" y1="-34" x2="18" y2="-34" stroke={layer.color} strokeWidth="2" />
              <line x1="0" y1="30" x2="-12" y2="82" stroke={layer.color} strokeWidth="2" />
              <line x1="0" y1="30" x2="12" y2="82" stroke={layer.color} strokeWidth="2" />
              <text
                x="0"
                y={152 + (i % 2) * 14}
                textAnchor="middle"
                fill={layer.color}
                fontFamily="monospace"
                fontSize="10"
              >
                {layer.label}
              </text>
            </g>
          ))}
          <text x="48" y="36" fill="#9fb0c9" fontFamily="monospace" fontSize="11">DRACO GLB · PARALLEL EXPLODE [E] · PEEL [H]</text>
        </svg>
      );

    case "casino-physics-lab":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d1412" />
          {/* Roulette wheel */}
          <circle cx="240" cy="200" r="132" fill="#12211c" stroke="#d4af37" strokeWidth="3" />
          <circle cx="240" cy="200" r="98" fill="none" stroke="#d4af37" strokeOpacity="0.45" strokeWidth="1.5" />
          {Array.from({ length: 18 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 18;
            return (
              <line
                key={i}
                x1={240 + Math.cos(a) * 58}
                y1={200 + Math.sin(a) * 58}
                x2={240 + Math.cos(a) * 126}
                y2={200 + Math.sin(a) * 126}
                stroke={i % 2 === 0 ? "#F06440" : "#ffffff"}
                strokeOpacity="0.35"
                strokeWidth="2"
              />
            );
          })}
          <circle cx="240" cy="200" r="58" fill="#0c1512" stroke="#d4af37" strokeWidth="2" />
          {/* Ball & trajectory */}
          <path d="M352 150 A120 120 0 1 1 200 84" fill="none" stroke="#34d399" strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="200" cy="84" r="8" fill="#f8fafc" />
          {/* Rigid body dice */}
          <g transform="translate(458, 128) rotate(14)">
            <rect width="68" height="68" rx="12" fill="#192320" stroke="#d4af37" strokeWidth="2" />
            <circle cx="20" cy="20" r="4.5" fill="#d4af37" />
            <circle cx="34" cy="34" r="4.5" fill="#d4af37" />
            <circle cx="48" cy="48" r="4.5" fill="#d4af37" />
          </g>
          <g transform="translate(486, 224) rotate(-18)">
            <rect width="60" height="60" rx="10" fill="#192320" stroke="#F06440" strokeWidth="2" />
            <circle cx="18" cy="18" r="4" fill="#F06440" />
            <circle cx="42" cy="18" r="4" fill="#F06440" />
            <circle cx="18" cy="42" r="4" fill="#F06440" />
            <circle cx="42" cy="42" r="4" fill="#F06440" />
          </g>
          <text x="414" y="346" fill="#d4af37" fontFamily="monospace" fontSize="11">CANNON-ES · BATCH WORKER</text>
        </svg>
      );

    case "visage-search":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0f131b" />
          {/* Face box */}
          <rect x="64" y="96" width="170" height="196" rx="10" fill="#161d29" stroke="#5B8DEF" strokeWidth="2" />
          <ellipse cx="149" cy="190" rx="52" ry="66" fill="none" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.5" />
          {/* 5 landmarks */}
          {[[130, 174], [168, 174], [149, 198], [134, 222], [164, 222]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#F06440" />
          ))}
          <text x="64" y="324" fill="#9fb0c9" fontFamily="monospace" fontSize="10">SCRFD-10GF · 512-D ARCFACE</text>
          {/* Embedding arrows */}
          <line x1="236" y1="194" x2="320" y2="194" stroke="#5B8DEF" strokeWidth="2" strokeDasharray="5 4" />
          {/* FAISS cluster graph */}
          {[
            [390, 128, "#5B8DEF"], [446, 110, "#5B8DEF"], [432, 162, "#5B8DEF"],
            [522, 180, "#F06440"], [558, 226, "#F06440"], [494, 232, "#F06440"],
            [388, 270, "#34d399"], [442, 292, "#34d399"],
          ].map(([x, y, c], i, arr) => {
            const next = arr[(i + 1) % arr.length];
            return (
              <g key={i}>
                <line x1={x as number} y1={y as number} x2={next[0] as number} y2={next[1] as number} stroke="#ffffff" strokeOpacity="0.1" />
                <circle cx={x as number} cy={y as number} r="14" fill={c as string} fillOpacity="0.2" stroke={c as string} strokeWidth="2" />
              </g>
            );
          })}
          <text x="358" y="346" fill="#9fb0c9" fontFamily="monospace" fontSize="10">DINOV2 · PHASH · FAISS FLAT-IP</text>
        </svg>
      );

    case "web-video-editor":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d1016" />
          {/* Preview frame */}
          <rect x="44" y="36" width="332" height="178" rx="8" fill="#161c26" stroke="#2c3647" />
          <polygon points="190,104 190,146 230,125" fill="#F06440" />
          {/* Keyframe bezier panel */}
          <rect x="394" y="36" width="202" height="178" rx="8" fill="#151a24" stroke="#2c3647" />
          <path d="M416 184 C465 184 480 76 574 68" fill="none" stroke="#5B8DEF" strokeWidth="3" />
          <circle cx="416" cy="184" r="5" fill="#F06440" />
          <circle cx="574" cy="68" r="5" fill="#F06440" />
          <text x="412" y="60" fill="#8fa0b8" fontFamily="monospace" fontSize="9">BEZIER GRAPH</text>
          {/* Timeline tracks */}
          {[
            { y: 244, clips: [[70, 140, "#5B8DEF"], [220, 210, "#5B8DEF"], [442, 130, "#F06440"]] },
            { y: 282, clips: [[48, 250, "#F06440"], [310, 190, "#eab308"]] },
            { y: 320, clips: [[90, 440, "#34d399"]] },
          ].map((track, i) => (
            <g key={i}>
              <rect x="44" y={track.y} width="552" height="28" rx="4" fill="#151922" />
              {track.clips.map(([x, w, c], j) => (
                <rect key={j} x={x as number} y={track.y + 3} width={w as number} height="22" rx="3" fill={c as string} fillOpacity="0.85" />
              ))}
            </g>
          ))}
          <line x1="278" y1="228" x2="278" y2="362" stroke="#F06440" strokeWidth="2.5" />
        </svg>
      );

    case "voiso-transcriber":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d131a" />
          {/* Dual waveforms */}
          <text x="52" y="68" fill="#5B8DEF" fontFamily="monospace" fontSize="11">CH 1 · CALLER (TAB / WASAPI)</text>
          {Array.from({ length: 42 }).map((_, i) => {
            const h = 10 + Math.abs(Math.sin(i * 0.65) * Math.cos(i * 0.23)) * 54;
            return <rect key={i} x={52 + i * 13} y={118 - h / 2} width="7" height={h} rx="3.5" fill="#5B8DEF" fillOpacity={0.85} />;
          })}
          <text x="52" y="196" fill="#F06440" fontFamily="monospace" fontSize="11">CH 2 · AGENT (LOCAL MIC)</text>
          {Array.from({ length: 42 }).map((_, i) => {
            const h = 8 + Math.abs(Math.cos(i * 0.5) * Math.sin(i * 0.37)) * 48;
            return <rect key={i} x={52 + i * 13} y={244 - h / 2} width="7" height={h} rx="3.5" fill="#F06440" fillOpacity={0.85} />;
          })}
          {/* Floating caption bar */}
          <rect x="62" y="302" width="516" height="58" rx="12" fill="#17202c" stroke="#334155" />
          <text x="86" y="330" fill="#f8fafc" fontFamily="sans-serif" fontSize="14" fontWeight="600">Caller: “Can we verify the updated departure window?”</text>
          <text x="86" y="349" fill="#34d399" fontFamily="monospace" fontSize="10">CUDA FLOAT16 · DISTIL-MEDIUM.EN · ~30MS</text>
        </svg>
      );

    case "meme-indexer":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#12141c" />
          {/* Search bar */}
          <rect x="64" y="48" width="512" height="44" rx="22" fill="#1a1f2c" stroke="#323b50" />
          <text x="92" y="75" fill="#e2e8f0" fontFamily="monospace" fontSize="13">search &quot;ironis / plot twist&quot; --offline</text>
          {/* Hybrid graph */}
          <rect x="64" y="132" width="160" height="64" rx="10" fill="#182230" stroke="#5B8DEF" strokeWidth="2" />
          <text x="144" y="160" textAnchor="middle" fill="#5B8DEF" fontFamily="monospace" fontSize="11">SQLITE FTS5</text>
          <text x="144" y="178" textAnchor="middle" fill="#9fb0c9" fontFamily="monospace" fontSize="9">Exact / Triggers</text>
          <rect x="64" y="228" width="160" height="64" rx="10" fill="#231c1e" stroke="#F06440" strokeWidth="2" />
          <text x="144" y="256" textAnchor="middle" fill="#F06440" fontFamily="monospace" fontSize="11">ONNX VECTORS</text>
          <text x="144" y="274" textAnchor="middle" fill="#c7b5b9" fontFamily="monospace" fontSize="9">EN + ID Semantic</text>
          <line x1="224" y1="164" x2="296" y2="212" stroke="#5B8DEF" strokeWidth="2" />
          <line x1="224" y1="260" x2="296" y2="212" stroke="#F06440" strokeWidth="2" />
          {/* Output cards */}
          {[
            { y: 126, tag: "[MEME-PICT @ 00:18]", label: "Absolute Cinema" },
            { y: 198, tag: "[MEME-PICT @ 00:42]", label: "Nah, I'd Win" },
            { y: 270, tag: "[MEME-PICT @ 01:09]", label: "Big Chungus" },
          ].map((m) => (
            <g key={m.label}>
              <rect x="296" y={m.y} width="280" height="54" rx="8" fill="#181f2b" stroke="#2c3648" />
              <text x="316" y={m.y + 23} fill="#34d399" fontFamily="monospace" fontSize="10">{m.tag}</text>
              <text x="316" y={m.y + 42} fill="#f1f5f9" fontFamily="sans-serif" fontSize="13" fontWeight="600">{m.label}</text>
            </g>
          ))}
          <text x="64" y="358" fill="#94a3b8" fontFamily="monospace" fontSize="10">100% OFFLINE AFTER INIT · FASTAPI GALLERY</text>
        </svg>
      );

    case "yt-style-analyzer":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#101319" />
          <text x="52" y="54" fill="#9fb0c9" fontFamily="monospace" fontSize="11">107 ANALYZED VIDEOS · 3 CHANNELS</text>
          {/* Pipeline steps */}
          {[
            { x: 52, title: "STAGE 1", sub: "FFmpeg / SRT", color: "#5B8DEF" },
            { x: 236, title: "STAGE 2", sub: "Colab VLM", color: "#F06440" },
            { x: 420, title: "STAGE 3", sub: "Guides & Skill", color: "#34d399" },
          ].map((s, i) => (
            <g key={s.title}>
              <rect x={s.x} y="82" width="168" height="72" rx="10" fill="#181e28" stroke={s.color} strokeWidth="2" />
              <text x={s.x + 18} y="112" fill={s.color} fontFamily="monospace" fontSize="12" fontWeight="bold">{s.title}</text>
              <text x={s.x + 18} y="134" fill="#e2e8f0" fontFamily="sans-serif" fontSize="13">{s.sub}</text>
              {i < 2 && <line x1={s.x + 168} y1="118" x2={s.x + 184} y2="118" stroke="#64748b" strokeWidth="2" />}
            </g>
          ))}
          {/* Bar comparisons */}
          {[
            { label: "Benjamin", wpm: 185, cuts: 12.0, y: 210, color: "#5B8DEF" },
            { label: "Dani", wpm: 172, cuts: 11.3, y: 262, color: "#F06440" },
            { label: "M. Reeves", wpm: 175, cuts: 8.0, y: 314, color: "#34d399" },
          ].map((ch) => (
            <g key={ch.label}>
              <text x="52" y={ch.y + 16} fill="#cbd5e1" fontFamily="monospace" fontSize="12">{ch.label}</text>
              <rect x="148" y={ch.y} width={ch.wpm * 1.9} height="22" rx="4" fill={ch.color} fillOpacity="0.85" />
              <text x={158 + ch.wpm * 1.9} y={ch.y + 15} fill="#9fb0c9" fontFamily="monospace" fontSize="11">{ch.wpm} WPM · {ch.cuts} cuts/m</text>
            </g>
          ))}
        </svg>
      );

    case "bluearchive-soulslike":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="ba-beam" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#66e0ff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#4da6ff" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="640" height="400" fill="#0b1428" />
          {/* Boss HP bar */}
          <rect x="110" y="34" width="420" height="10" rx="5" fill="#172544" stroke="#36538f" />
          <rect x="112" y="36" width="290" height="6" rx="3" fill="#f06440" />
          <text x="320" y="25" textAnchor="middle" fill="#a7c8ff" fontFamily="monospace" fontSize="10">PEROROZILLA · PHASE II · 13-HABIT ADAPTATION</text>
          {/* Arena floor rings */}
          <ellipse cx="320" cy="245" rx="230" ry="86" fill="#101f3d" stroke="#4da6ff" strokeOpacity="0.28" strokeWidth="1.5" />
          <ellipse cx="320" cy="245" rx="145" ry="54" fill="none" stroke="#66e0ff" strokeOpacity="0.2" strokeDasharray="6 6" />
          {/* Boss halo & silhouette */}
          <ellipse cx="168" cy="146" rx="58" ry="18" fill="none" stroke="#66e0ff" strokeWidth="2.5" transform="rotate(-14 168 146)" />
          <circle cx="168" cy="196" r="44" fill="#1a2f57" stroke="#66e0ff" strokeWidth="2" />
          <circle cx="182" cy="184" r="7" fill="#f06440" />
          <circle cx="156" cy="186" r="5" fill="#66e0ff" />
          {/* Sweeping beam cone */}
          <polygon points="188,194 560,152 560,296" fill="url(#ba-beam)" />
          <line x1="188" y1="194" x2="560" y2="224" stroke="#66e0ff" strokeWidth="2" strokeDasharray="6 4" />
          {/* 3-character squad rings */}
          {[
            { x: 410, y: 218, name: "YUUKA", color: "#5b8def", active: true },
            { x: 472, y: 256, name: "HASUMI", color: "#f06440", active: false },
            { x: 356, y: 274, name: "SUZUMI", color: "#34d399", active: false },
          ].map((c) => (
            <g key={c.name}>
              <ellipse cx={c.x} cy={c.y + 12} rx="24" ry="9" fill="none" stroke={c.color} strokeWidth={c.active ? "2.5" : "1.5"} strokeOpacity={c.active ? 1 : 0.6} />
              <circle cx={c.x} cy={c.y - 4} r="10" fill={c.color} fillOpacity={c.active ? 0.9 : 0.45} />
              <text x={c.x} y={c.y + 34} textAnchor="middle" fill="#cbd5e1" fontFamily="monospace" fontSize="9">{c.name}</text>
            </g>
          ))}
          {/* EX bar HUD */}
          <rect x="48" y="346" width="220" height="12" rx="6" fill="#13203b" stroke="#2d4778" />
          <rect x="50" y="348" width="152" height="8" rx="4" fill="#66e0ff" />
          <text x="50" y="338" fill="#66e0ff" fontFamily="monospace" fontSize="10">EX GAUGE · 6.9 / 10 · ACTIVE RELOAD</text>
          <text x="415" y="356" fill="#9fb0c9" fontFamily="monospace" fontSize="10">THREE.JS · OFFLINE GLB</text>
        </svg>
      );

    case "grand-metropolis":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d1714" />
          {/* Board frame */}
          <rect x="170" y="36" width="300" height="300" rx="8" fill="#132922" stroke="#d4af37" strokeWidth="3" />
          <rect x="218" y="84" width="204" height="204" fill="#0f211b" stroke="#d4af37" strokeOpacity="0.6" strokeWidth="1.5" />
          {/* Corner tiles */}
          {[
            [170, 36, "FP"], [422, 36, "JAIL"],
            [170, 288, "GO"], [422, 288, "TAX"],
          ].map(([x, y, label]) => (
            <g key={label as string}>
              <rect x={x as number} y={y as number} width="48" height="48" fill="#18332a" stroke="#d4af37" strokeWidth="1.2" />
              <text x={(x as number) + 24} y={(y as number) + 28} textAnchor="middle" fill="#d4af37" fontFamily="monospace" fontSize="10" fontWeight="bold">{label}</text>
            </g>
          ))}
          {/* Colored deed strips along top & bottom */}
          {["#f06440", "#f06440", "#eab308", "#34d399", "#34d399", "#5b8def"].map((c, i) => (
            <g key={i}>
              <rect x={222 + i * 33} y={38} width="29" height="10" fill={c} rx="1" />
              <rect x={222 + i * 33} y={324} width="29" height="10" fill={c} rx="1" />
              <rect x={172} y={88 + i * 33} width="10" height="29" fill={c} rx="1" />
              <rect x={458} y={88 + i * 33} width="10" height="29" fill={c} rx="1" />
            </g>
          ))}
          {/* Center title & dice */}
          <text x="320" y="168" textAnchor="middle" fill="#d4af37" fontFamily="sans-serif" fontSize="16" fontWeight="700" letterSpacing="2">METROPOLIS</text>
          <text x="320" y="186" textAnchor="middle" fill="#8fb7aa" fontFamily="monospace" fontSize="9">40 SPACES · PRIVATE ROOM</text>
          <g transform="translate(286, 206) rotate(-10)">
            <rect width="30" height="30" rx="6" fill="#f6f4ef" />
            <circle cx="9" cy="9" r="2.6" fill="#111315" />
            <circle cx="15" cy="15" r="2.6" fill="#111315" />
            <circle cx="21" cy="21" r="2.6" fill="#111315" />
          </g>
          <g transform="translate(328, 210) rotate(12)">
            <rect width="30" height="30" rx="6" fill="#d4af37" />
            <circle cx="9" cy="9" r="2.6" fill="#111315" />
            <circle cx="21" cy="9" r="2.6" fill="#111315" />
            <circle cx="9" cy="21" r="2.6" fill="#111315" />
            <circle cx="21" cy="21" r="2.6" fill="#111315" />
          </g>
          {/* Side telemetry */}
          <text x="48" y="370" fill="#d4af37" fontFamily="monospace" fontSize="10">RFC 6455 WEBSOCKET · ZERO NPM DEPS · ROOM CODE</text>
          <text x="515" y="120" fill="#9fb0c9" fontFamily="monospace" fontSize="10">ROOM</text>
          <rect x="498" y="130" width="94" height="30" rx="6" fill="#152c25" stroke="#d4af37" />
          <text x="545" y="149" textAnchor="middle" fill="#f2efe9" fontFamily="monospace" fontSize="12" fontWeight="bold">K7M4XP</text>
        </svg>
      );

    case "ai-mind-map":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d111a" />
          {/* Bilateral curved tree edges */}
          {[
            { y: 92, c: "#38bdf8", label: "DATA & TOKENS", side: -1 },
            { y: 158, c: "#818cf8", label: "OPTIMIZATION", side: -1 },
            { y: 224, c: "#c084fc", label: "POST-TRAINING", side: -1 },
            { y: 290, c: "#fb7185", label: "INFERENCE", side: -1 },
            { y: 92, c: "#f59e0b", label: "CLASSICAL ML", side: 1 },
            { y: 158, c: "#2dd4bf", label: "TRANSFORMERS", side: 1 },
            { y: 224, c: "#34d399", label: "DIFFUSION", side: 1 },
            { y: 290, c: "#eab308", label: "AGENTS & TOOLS", side: 1 },
          ].map((n) => {
            const tx = n.side < 0 ? 186 : 454;
            const cx1 = n.side < 0 ? 236 : 404;
            const cx2 = n.side < 0 ? 250 : 390;
            const sx = n.side < 0 ? 268 : 372;
            return (
              <g key={n.label}>
                <path
                  d={`M${sx},192 C${cx2},192 ${cx1},${n.y} ${tx},${n.y}`}
                  fill="none"
                  stroke={n.c}
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
                <rect
                  x={n.side < 0 ? 48 : 454}
                  y={n.y - 18}
                  width="138"
                  height="36"
                  rx="8"
                  fill="#151b29"
                  stroke={n.c}
                  strokeWidth="1.5"
                />
                <text
                  x={n.side < 0 ? 117 : 523}
                  y={n.y + 4}
                  textAnchor="middle"
                  fill="#e2e8f0"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
          {/* Derivation dashed arc */}
          <path d="M523,110 C596,130 596,140 523,140" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Core node */}
          <rect x="266" y="160" width="108" height="64" rx="14" fill="#172033" stroke="#f06440" strokeWidth="2.5" />
          <text x="320" y="189" textAnchor="middle" fill="#f8fafc" fontFamily="sans-serif" fontSize="13" fontWeight="700">AI</text>
          <text x="320" y="207" textAnchor="middle" fill="#9fb0c9" fontFamily="monospace" fontSize="10">ANATOMY</text>
          <text x="320" y="358" textAnchor="middle" fill="#94a3b8" fontFamily="monospace" fontSize="10">MIND MAP [1] · PIPELINE [2] · LINEAGE [3]</text>
        </svg>
      );

    case "screen-translator":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0d121a" />
          {/* Android handset silhouette */}
          <rect x="218" y="28" width="204" height="344" rx="26" fill="#151c27" stroke="#36465e" strokeWidth="3" />
          <rect x="232" y="54" width="176" height="292" rx="14" fill="#0f151f" stroke="#243044" />
          <rect x="292" y="38" width="56" height="6" rx="3" fill="#2c3a50" />
          {/* Original OCR boxes */}
          <rect x="248" y="84" width="144" height="34" rx="6" fill="none" stroke="#5b8def" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="320" y="106" textAnchor="middle" fill="#93c5fd" fontFamily="sans-serif" fontSize="14">今日はいい天気</text>
          {/* Translated inline overlay */}
          <rect x="248" y="128" width="144" height="38" rx="8" fill="#1e2c42" stroke="#34d399" strokeWidth="1.8" />
          <text x="320" y="151" textAnchor="middle" fill="#e2e8f0" fontFamily="sans-serif" fontSize="12" fontWeight="600">Nice weather today</text>
          <rect x="248" y="188" width="116" height="30" rx="6" fill="none" stroke="#5b8def" strokeDasharray="4 3" strokeWidth="1.5" />
          <text x="306" y="208" textAnchor="middle" fill="#93c5fd" fontFamily="sans-serif" fontSize="13">开始游戏</text>
          <rect x="248" y="226" width="116" height="34" rx="8" fill="#2a1d1b" stroke="#f06440" strokeWidth="1.8" />
          <text x="306" y="247" textAnchor="middle" fill="#f8fafc" fontFamily="sans-serif" fontSize="12" fontWeight="600">Start Game</text>
          {/* Floating trigger bubble */}
          <circle cx="386" cy="296" r="18" fill="#f06440" />
          <text x="386" y="301" textAnchor="middle" fill="#ffffff" fontFamily="monospace" fontSize="11" fontWeight="bold">文A</text>
          {/* Left & right callout pills */}
          <text x="52" y="114" fill="#5b8def" fontFamily="monospace" fontSize="10">ML KIT CJK OCR</text>
          <text x="52" y="134" fill="#94a3b8" fontFamily="monospace" fontSize="10">MediaProjection</text>
          <text x="52" y="154" fill="#34d399" fontFamily="monospace" fontSize="10">ColorSampler</text>
          <text x="454" y="114" fill="#f06440" fontFamily="monospace" fontSize="10">PROVIDERS</text>
          <text x="454" y="136" fill="#cbd5e1" fontFamily="monospace" fontSize="10">• Google Online</text>
          <text x="454" y="156" fill="#cbd5e1" fontFamily="monospace" fontSize="10">• DeepL (BYOK)</text>
          <text x="454" y="176" fill="#34d399" fontFamily="monospace" fontSize="10">• Offline ML Kit</text>
        </svg>
      );

    case "tactical-operator":
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#0b1210" />
          {/* Tactical grid */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v${i}`} x1={40 + i * 52} y1="30" x2={40 + i * 52} y2="335" stroke="#34d399" strokeOpacity="0.08" />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`h${i}`} x1="40" y1={30 + i * 50} x2="600" y2={30 + i * 50} stroke="#34d399" strokeOpacity="0.08" />
          ))}
          {/* Topo contour ellipses */}
          <ellipse cx="260" cy="185" rx="165" ry="102" fill="none" stroke="#34d399" strokeOpacity="0.22" strokeWidth="1.2" />
          <ellipse cx="260" cy="185" rx="115" ry="70" fill="none" stroke="#34d399" strokeOpacity="0.3" strokeWidth="1.2" />
          <ellipse cx="260" cy="185" rx="64" ry="38" fill="none" stroke="#34d399" strokeOpacity="0.38" strokeWidth="1.2" />
          {/* Mesh network links */}
          {[
            [185, 165, 290, 148],
            [290, 148, 378, 224],
            [185, 165, 260, 250],
            [260, 250, 378, 224],
            [290, 148, 260, 250],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5b8def" strokeWidth="1.8" strokeDasharray="5 4" />
          ))}
          {/* Team nodes */}
          {[
            { x: 185, y: 165, label: "ALPHA-1", c: "#34d399" },
            { x: 290, y: 148, label: "BRAVO-2", c: "#5b8def" },
            { x: 260, y: 250, label: "RELAY-LORA", c: "#f06440" },
            { x: 378, y: 224, label: "CHARLIE-3", c: "#34d399" },
          ].map((u) => (
            <g key={u.label}>
              <circle cx={u.x} cy={u.y} r="13" fill={u.c} fillOpacity="0.18" stroke={u.c} strokeWidth="2" />
              <circle cx={u.x} cy={u.y} r="3.5" fill={u.c} />
              <text x={u.x} y={u.y + 26} textAnchor="middle" fill="#e2e8f0" fontFamily="monospace" fontSize="9">{u.label}</text>
            </g>
          ))}
          {/* Compass rose */}
          <g transform="translate(526, 112)">
            <circle cx="0" cy="0" r="42" fill="#0f1b17" stroke="#34d399" strokeOpacity="0.6" strokeWidth="1.5" />
            <polygon points="0,-32 6,0 0,32 -6,0" fill="#f06440" />
            <text x="0" y="-48" textAnchor="middle" fill="#34d399" fontFamily="monospace" fontSize="10" fontWeight="bold">N</text>
            <text x="0" y="60" textAnchor="middle" fill="#9fb0c9" fontFamily="monospace" fontSize="9">HDG 042°</text>
          </g>
          {/* Telemetry strip */}
          <rect x="44" y="344" width="552" height="32" rx="6" fill="#101a16" stroke="#243a31" />
          <text x="62" y="364" fill="#34d399" fontFamily="monospace" fontSize="10">MBTILES · SRTM DEM · BLE · MESHTASTIC · USB LORA · WI-FI AWARE · GNSS/PDR</text>
        </svg>
      );

    case "yt-downloader":
    default:
      return (
        <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="400" fill="#10141a" />
          <rect x="64" y="64" width="512" height="272" rx="12" fill="#171d27" stroke="#2c3545" />
          <circle cx="90" cy="88" r="5" fill="#F06440" />
          <circle cx="108" cy="88" r="5" fill="#eab308" />
          <circle cx="126" cy="88" r="5" fill="#34d399" />
          <text x="146" y="92" fill="#94a3b8" fontFamily="monospace" fontSize="11">download_youtube.py — 720p + EN SRT</text>
          <line x1="64" y1="108" x2="576" y2="108" stroke="#263042" />
          <text x="88" y="148" fill="#34d399" fontFamily="monospace" fontSize="13">$ python download_youtube.py links.txt</text>
          <text x="88" y="182" fill="#cbd5e1" fontFamily="monospace" fontSize="12">[1/44] Fetching 720p mp4 + m4a…</text>
          <rect x="88" y="198" width="440" height="12" rx="6" fill="#0f141c" />
          <rect x="88" y="198" width="352" height="12" rx="6" fill="#5B8DEF" />
          <text x="88" y="242" fill="#cbd5e1" fontFamily="monospace" fontSize="12">[2/44] Writing English subtitle track (.srt)…</text>
          <rect x="88" y="258" width="440" height="12" rx="6" fill="#0f141c" />
          <rect x="88" y="258" width="440" height="12" rx="6" fill="#34d399" />
          <text x="88" y="302" fill="#94a3b8" fontFamily="monospace" fontSize="11">UTF-8 BOM safe · yt-dlp wrapper · ffmpeg mux</text>
        </svg>
      );
  }
}
