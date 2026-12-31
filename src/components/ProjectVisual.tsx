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
