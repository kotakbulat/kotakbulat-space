export type ProjectCategory =
  | "AI & Vision"
  | "Creative Studios"
  | "Simulation & Quant"
  | "Creator Tooling"
  | "CAD & Hardware"
  | "Web Games"
  | "Android & Mobile";

export type ProjectVisualType =
  | "web-daw"
  | "lip-reader"
  | "quant-backtester"
  | "human-anatomy-3d"
  | "casino-physics-lab"
  | "visage-search"
  | "web-video-editor"
  | "voiso-transcriber"
  | "meme-indexer"
  | "yt-style-analyzer"
  | "yt-downloader"
  | "mounting-bracket"
  | "bluearchive-soulslike"
  | "grand-metropolis"
  | "ai-mind-map"
  | "screen-translator"
  | "tactical-operator";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  featured: boolean;
  year: string;
  status: "Open Source" | "Active Research";
  runtime: string;
  summary: string;
  problem: string;
  approach: string;
  highlights: string[];
  architecture: { layer: string; detail: string }[];
  stack: string[];
  quickStart: { label: string; command: string }[];
  githubUrl: string;
  repoName: string;
  visualType: ProjectVisualType;
  images?: ProjectImage[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "AI & Vision",
  "Creative Studios",
  "Simulation & Quant",
  "Creator Tooling",
  "CAD & Hardware",
  "Web Games",
  "Android & Mobile",
];

export const PROJECTS: Project[] = [
  {
    slug: "web-daw",
    index: "01",
    title: "SONIQ STUDIO",
    subtitle: "All-in-one browser-native Digital Audio Workstation",
    category: "Creative Studios",
    featured: true,
    year: "2026",
    status: "Open Source",
    runtime: "Browser + Optional Python",
    summary:
      "A zero-install Web Audio DAW synthesizing the signature workflows of FL Studio, Ableton Live, Logic Pro, and BandLab — complete with step sequencer, piano roll, horizontal FX rack, arrangement timeline, and vertical mixer.",
    problem:
      "Desktop DAWs lock basic beatmaking, arrangement, and sound-design workflows behind heavy installers and fragmented UI paradigms across different tools.",
    approach:
      "Combines pattern-first sequencing (FL Studio), left-to-right macro signal chains (Ableton), linear cycle-loop arrangement and console mixing (Logic), and Web Audio immediacy (BandLab) into one React 19 + TypeScript workspace, backed by an optional Python audio analyzer.",
    highlights: [
      "16/32-step drum sequencer with groove and Euclidean generators plus per-pad volume, pan, and mute",
      "Piano roll with scale snapping, chord stamps, and draggable velocity lane",
      "Horizontal Device Rack: PolySynth, 2-op FM keys, Bass 808, synthesized 8-pad kit, and 6 bypassable FX modules (EQ3 → Drive → Filter → Chorus → Delay → Reverb)",
      "Live microphone capture via MediaRecorder, drag-and-drop sample import, and OfflineAudioContext 16-bit WAV / MIDI export",
      "Optional local Python backend (server/app.py & analyzer.py) for reverse-engineering reference audio structure",
    ],
    architecture: [
      { layer: "Synthesis Engine", detail: "Pure Web Audio API (AudioEngine, SampledInstrumentEngine, synths.ts)" },
      { layer: "Per-Track DSP", detail: "ChannelStrip chain with low/mid/high EQ3, WaveShaper drive, BiquadFilter, chorus, delay, reverb" },
      { layer: "UI & State", detail: "React 19, Tailwind CSS v4, Zustand store with virtual QWERTY / Web MIDI keyboard" },
      { layer: "Optional Analyzer", detail: "Python server (server/app.py + server/analyzer.py) for reference track inspection" },
    ],
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind v4", "Zustand", "Web Audio API", "Python"],
    quickStart: [
      { label: "Clone & install", command: "git clone https://github.com/kotakbulat/web-daw.git\ncd web-daw\nnpm install" },
      { label: "Start dev server", command: "npm run dev" },
    ],
    githubUrl: "https://github.com/kotakbulat/web-daw",
    repoName: "kotakbulat/web-daw",
    visualType: "web-daw",
  },
  {
    slug: "lip-reader",
    index: "02",
    title: "LipLens Studio",
    subtitle: "Multilingual 100% visual-only lip-reading studio",
    category: "AI & Vision",
    featured: true,
    year: "2026",
    status: "Active Research",
    runtime: "Local GPU / CPU ONNX",
    summary:
      "Local visual speech recognition (VSR) studio powered by Auto-AVSR and MediaPipe. Upload any video or record from webcam across 7 languages — audio is ignored completely during inference.",
    problem:
      "Evaluating visual speech models across multiple languages usually requires scattered research repos, fragile preprocessing, and manual affine face crops.",
    approach:
      "Standardizes every input to 25 fps with BlazeFace 4-point similarity alignment to an 88×88 grayscale mouth ROI, pairs ONNX INT8 CPU inference for English with CUDA PyTorch backends for 6 additional languages, and caches logits for instant CTC re-decoding.",
    highlights: [
      "7 languages: English (Auto-AVSR INT8 ONNX), Chinese, Japanese, Indonesian, French, Arabic (RTL UI), and Russian",
      "40-point lip tracking overlay synchronized with outer/inner lip contours, corner-bracket reticle, and live MAR velocity telemetry",
      "Pure visual-VAD segmentation from lip-motion stillness valleys enforcing <= 480-frame inference chunks",
      "Cached logits.npz allows instant switching between Prefix Beam Search (N-best) and Greedy CTC decoding in under 100 ms",
      "Optional BYOK Gemini/OpenAI refinement for homopheme repair and one-click SRT/JSON exports",
    ],
    architecture: [
      { layer: "Preprocessing", detail: "ffmpeg 25 fps H.264 normalization + MediaPipe 4-point affine alignment to 88×88 mouth ROI" },
      { layer: "Inference Backends", detail: "ONNX Runtime INT8 (EN) + CUDA PyTorch fp16 with single-model VRAM eviction (ZH/JA/ID/FR/AR/RU)" },
      { layer: "Frontend Studio", detail: "React + Canvas overlay + synchronized side-by-side neural mouth feed" },
    ],
    stack: ["Python 3.12", "FastAPI", "ONNX Runtime", "PyTorch", "MediaPipe", "ffmpeg", "React"],
    quickStart: [
      { label: "Clone & launch on Windows", command: "git clone https://github.com/kotakbulat/lip-reader.git\ncd lip-reader\n.\\start.ps1" },
      { label: "Manual backend model setup", command: "cd backend\n.\\.venv\\Scripts\\python.exe -m app.models_manager" },
    ],
    githubUrl: "https://github.com/kotakbulat/lip-reader",
    repoName: "kotakbulat/lip-reader",
    visualType: "lip-reader",
  },
  {
    slug: "quant-backtester",
    index: "03",
    title: "QuantForge",
    subtitle: "Institutional-style backtesting & paper trading terminal",
    category: "Simulation & Quant",
    featured: true,
    year: "2026",
    status: "Open Source",
    runtime: "Browser (Client-Side)",
    summary:
      "Browser-native quantitative strategy backtester, parameter grid optimizer, Monte Carlo risk simulator, and live paper trading workstation with Algo Bot Arena and unit-tested execution engines.",
    problem:
      "Retail traders jump between spreadsheets, Python notebooks, and opaque broker UIs without unified tear sheets, slippage-aware metrics, or fast parameter stress testing.",
    approach:
      "Runs a modular TypeScript backtesting engine directly in the browser with built-in datasets, CSV upload, custom strategy code editing, live stream hooks, and comprehensive Vitest coverage across core engine modules.",
    highlights: [
      "Interactive equity and drawdown chart paired with KPI ribbon, monthly return heatmaps, and rolling metrics",
      "Parameter optimization heatmaps and stochastic Monte Carlo equity fan simulation views",
      "Strategy comparison dashboard plus searchable trade ledger and return distribution histogram",
      "Paper trading workspace with live order ticket, order book panel, manual blotter, and pattern summarizer",
      "Automated Vitest suites covering engine, market data, market summary, paper trading, and pattern detection",
    ],
    architecture: [
      { layer: "Core Engine", detail: "backtester.ts, indicators.ts, strategies.ts, metrics.ts, analytics.ts" },
      { layer: "Simulation Views", detail: "TearSheetView, OptimizationView, MonteCarloView, ComparisonView, PaperTradingView" },
      { layer: "Data Services", detail: "CSV parser, synthetic timeframe resampler, marketData.ts, liveStream.ts" },
    ],
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind v4", "Vitest", "Lucide Icons"],
    quickStart: [
      { label: "Clone & install", command: "git clone https://github.com/kotakbulat/quant-backtester.git\ncd quant-backtester\nnpm install" },
      { label: "Run terminal & tests", command: "npm run dev\nnpm test" },
    ],
    githubUrl: "https://github.com/kotakbulat/quant-backtester",
    repoName: "kotakbulat/quant-backtester",
    visualType: "quant-backtester",
  },
  {
    slug: "human-anatomy-3d",
    index: "04",
    title: "ANATOMA 3D",
    subtitle: "Volumetric browser-based human anatomy atlas",
    category: "Simulation & Quant",
    featured: true,
    year: "2026",
    status: "Open Source",
    runtime: "Browser WebGL",
    summary:
      "Interactive 3D anatomical atlas combining Draco-compressed GLB meshes, custom tissue shaders, parallel layer explosion, structure peeling, and animated physiological flow curves.",
    problem:
      "Most interactive anatomy viewers lock multi-system layering, exploded inspection, and peeling behind expensive subscriptions or slow desktop downloads.",
    approach:
      "Bundles compressed anatomical GLB layers (skeleton, muscular, cardiovascular, nervous, visceral, skin, pelvis, reproductive) with a local Draco decoder directly in public/ so the entire atlas loads fast inside Three.js.",
    highlights: [
      "8+ toggleable anatomical systems with custom procedural tissue shaders and organ catalog inspector",
      "Parallel exploded separation (E), individual structure peel (H), undo peel (U), and camera presets (R)",
      "Animated physiological flow curves with play/pause control (Space) and contextual 3D callout overlays",
      "Local Draco WASM decoder with all GLB meshes kept lightweight (< 10 MB each)",
    ],
    architecture: [
      { layer: "3D Scene Engine", detail: "AnatomyEngine.ts, loadZAnatomy.ts, zAnatomyClassifier.ts, coordinates.ts" },
      { layer: "Shaders & Geometry", detail: "tissueShaders.ts, flowCurves.ts, procedural builders for skin/adipose/pelvis" },
      { layer: "UI Controls", detail: "SystemsSidebar, RightInspector, PhysiologyBar, CalloutOverlay via Zustand" },
    ],
    stack: ["React 19", "TypeScript", "Vite 6", "Three.js", "Draco GLTF", "Tailwind v4", "Zustand"],
    quickStart: [
      { label: "Clone & install", command: "git clone https://github.com/kotakbulat/human-anatomy-3d.git\ncd human-anatomy-3d\nnpm install" },
      { label: "Start viewer", command: "npm run dev" },
    ],
    githubUrl: "https://github.com/kotakbulat/human-anatomy-3d",
    repoName: "kotakbulat/human-anatomy-3d",
    visualType: "human-anatomy-3d",
  },
  {
    slug: "casino-physics-lab",
    index: "05",
    title: "VELVET LAB",
    subtitle: "3D rigid-body physics casino & advantage simulator",
    category: "Simulation & Quant",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Browser WebGL + Workers",
    summary:
      "Physics-driven simulator for inspecting mechanical randomness across rigid-body dice rolls, roulette wheel ball trajectories, card deck shuffles, and blackjack card counting.",
    problem:
      "Analytical probability formulas describe idealized randomness, making it difficult to visualize how launch parameters, friction, and wheel tilt deviate from theory.",
    approach:
      "Pairs Cannon-es rigid-body simulation and PBR Three.js scenes with Web Worker batch sweeps so analytical predictions sit directly alongside empirical physics outcomes.",
    highlights: [
      "4 dedicated labs: Dice Lab, Roulette Lab, Shuffle Lab, and Blackjack Counting Lab",
      "Web Worker batch simulation runner for collecting empirical distributions without freezing the UI",
      "Side-by-side analytical vs empirical prediction comparison cards and Web Audio foley feedback",
    ],
    architecture: [
      { layer: "Physics & Scenes", detail: "Cannon-es + Three.js PBR scenes for Dice, Roulette, and Shuffle labs" },
      { layer: "Compute Layer", detail: "physicsBatch.worker.ts & batchWorkerClient.ts for off-main-thread sweeps" },
      { layer: "Math & Rules", detail: "analyticalPredictor.ts, roulettePhysics.ts, blackjack.ts, stats.ts" },
    ],
    stack: ["React 19", "TypeScript", "Three.js", "Cannon-es", "Tailwind v4", "Zustand", "Web Workers"],
    quickStart: [
      { label: "Clone & install", command: "git clone https://github.com/kotakbulat/casino-physics-lab.git\ncd casino-physics-lab\nnpm install" },
      { label: "Start lab", command: "npm run dev" },
    ],
    githubUrl: "https://github.com/kotakbulat/casino-physics-lab",
    repoName: "kotakbulat/casino-physics-lab",
    visualType: "casino-physics-lab",
  },
  {
    slug: "visage-search",
    index: "06",
    title: "VISAGE Search",
    subtitle: "Local GPU-accelerated reverse image & face search studio",
    category: "AI & Vision",
    featured: false,
    year: "2026",
    status: "Active Research",
    runtime: "Local DirectML / CPU",
    summary:
      "Hybrid visual search studio combining InsightFace SCRFD + ArcFace face embeddings, Meta DINOv2-Small visual vectors, perceptual hashing, FAISS indexing, and cosine identity clustering.",
    problem:
      "Searching personal image archives by face identity or near-duplicate composition normally requires uploading private media to third-party cloud APIs.",
    approach:
      "Runs SCRFD-10GF, ArcFace ResNet-50 (512-D with Flip-TTA), DINOv2-Small (384-D CLS + patch fusion), and pHash/dHash completely locally inside a FAISS IndexIDMap2 + SQLite metadata store.",
    highlights: [
      "Local DirectML GPU acceleration (RTX 4060 tested) with automatic CPU fallback",
      "Cosine AgglomerativeClustering with persistent custom identity labels across face crops",
      "Zero-key cropped-face enhancement studio plus one-click launchers for Lens, Bing, Yandex, and TinEye",
      "Optional BYO-key connectors for Bing Visual Search, SerpApi Google Lens, or custom REST endpoints",
    ],
    architecture: [
      { layer: "Vision Models", detail: "SCRFD-10GF detection, ArcFace w600k_r50 recognition, DINOv2-Small general embeddings" },
      { layer: "Index & Store", detail: "FAISS IndexFlatIP inside IndexIDMap2 + pHash/dHash + SQLite metadata" },
      { layer: "Web UI", detail: "React 19 + TypeScript + Vite + Tailwind CSS v4 frontend talking to FastAPI" },
    ],
    stack: ["Python", "FastAPI", "ONNX DirectML", "FAISS", "InsightFace", "DINOv2", "React 19"],
    quickStart: [
      { label: "Clone & launch", command: "git clone https://github.com/kotakbulat/visage-search.git\ncd visage-search\n.\\start.ps1" },
    ],
    githubUrl: "https://github.com/kotakbulat/visage-search",
    repoName: "kotakbulat/visage-search",
    visualType: "visage-search",
  },
  {
    slug: "web-video-editor",
    index: "07",
    title: "AetherCut",
    subtitle: "Local-first browser NLE video editor",
    category: "Creative Studios",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Browser (Canvas + IndexedDB)",
    summary:
      "Browser-based non-linear video editor featuring a custom Canvas 2D compositor, multi-track timeline, bezier keyframe graph editor, procedural motion graphics, VFX engine, and IndexedDB media storage.",
    problem:
      "Quick video prototypes and motion-graphic overlays often force creators into bloated desktop NLE suites or watermarked cloud editors.",
    approach:
      "Keeps media blobs inside browser IndexedDB, auto-saves project timelines to localStorage, synthesizes preview audio tracks with Web Audio, and composites layers directly on Canvas 2D.",
    highlights: [
      "Multi-track timeline with waveform peak rendering, drag-and-drop import, and keyboard shortcuts",
      "Keyframe Graph Editor with bezier interpolation curves and property inspector panel",
      "Built-in procedural scenes, motion graphics templates, and real-time VFX engine",
      "Client-side project persistence and direct browser export pipeline",
    ],
    architecture: [
      { layer: "Render & Export", detail: "Compositor.ts, vfxEngine.ts, motionGraphics.ts, proceduralScenes.ts, ExportEngine.ts" },
      { layer: "Audio", detail: "AudioEngine.ts + audioSynth.ts for synthesized stems and waveform peaks" },
      { layer: "Storage", detail: "blobStore.ts (IndexedDB) + storage.ts (localStorage) + Zustand stores" },
    ],
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind v4", "Canvas 2D", "Web Audio", "IndexedDB"],
    quickStart: [
      { label: "Clone & install", command: "git clone https://github.com/kotakbulat/web-video-editor.git\ncd web-video-editor\nnpm install" },
      { label: "Start editor", command: "npm run dev" },
    ],
    githubUrl: "https://github.com/kotakbulat/web-video-editor",
    repoName: "kotakbulat/web-video-editor",
    visualType: "web-video-editor",
  },
  {
    slug: "voiso-transcriber",
    index: "08",
    title: "Voiso Live Transcriber",
    subtitle: "Real-time dual-channel CUDA call subtitle transcriber",
    category: "AI & Vision",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Local CUDA + Chrome Extension",
    summary:
      "Zoom-style English live subtitle transcriber running 100% locally on an NVIDIA RTX 4060 via faster-whisper CUDA float16 — separating Customer and Agent channels with zero external APIs.",
    problem:
      "Live customer calls need instant, low-latency captions without routing sensitive voice audio through cloud transcription APIs or wrestling with virtual audio cables.",
    approach:
      "Offers both a Chrome Extension that captures only the active call tab with a draggable floating subtitle bar and a direct WASAPI Loopback fallback served on localhost.",
    highlights: [
      "Dual-channel transcription separating remote caller (tab/loopback audio) from local microphone",
      "Draggable floating subtitle overlay and full timestamped transcript in Chrome Side Panel",
      "Hot-swappable faster-whisper models: distil-small.en (~15–25 ms), distil-medium.en, distil-large-v3, and large-v3-turbo",
      "Audio stays 100% on-device — zero Voiso API keys or virtual cables required",
    ],
    architecture: [
      { layer: "Inference Server", detail: "FastAPI + WebSocket backend running faster-whisper CUDA float16" },
      { layer: "Audio Capture", detail: "Mode A: Chrome Extension tabCapture | Mode B: PyAudioWPatch WASAPI Loopback" },
      { layer: "Runtime", detail: "Managed with uv on Python 3.12 with cuBLAS/cuDNN wheels" },
    ],
    stack: ["Python 3.12", "faster-whisper", "CUDA", "FastAPI", "WebSockets", "Chrome Extension", "uv"],
    quickStart: [
      { label: "Clone & start backend", command: "git clone https://github.com/kotakbulat/voiso-transcriber.git\ncd voiso-transcriber\nuv run uvicorn backend.server:app --host 127.0.0.1 --port 8765" },
      { label: "Load Chrome Extension", command: "chrome://extensions → Developer mode → Load unpacked → voiso-transcriber/extension" },
    ],
    githubUrl: "https://github.com/kotakbulat/voiso-transcriber",
    repoName: "kotakbulat/voiso-transcriber",
    visualType: "voiso-transcriber",
  },
  {
    slug: "meme-indexer",
    index: "09",
    title: "Local Meme Indexer",
    subtitle: "Offline bilingual hybrid semantic meme search & script matcher",
    category: "Creator Tooling",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Local CLI + Web App",
    summary:
      "100% offline meme database for video editing workflows, fusing SQLite FTS5 keyword search with multilingual ONNX embeddings so English and Indonesian queries find exact or situational memes.",
    problem:
      "During video editing, remembering the right meme for an ironic beat slows down pacing — especially when mixing Indonesian scripts with English meme lore.",
    approach:
      "Embeds curated meme guides and triggers locally via fastembed (paraphrase-multilingual-MiniLM-L12-v2), stores vectors in SQLite WAL alongside FTS5, and includes an automated script-to-meme slot mapper.",
    highlights: [
      "Hybrid SQLite FTS5 + float32 ONNX semantic vector search working completely offline after init",
      "Cross-lingual matching: Indonesian and English queries hit literal and situational meme templates",
      "Automated match-script CLI inserting [MEME-PICT] slots at configurable WPM and 15–30s intervals",
      "Built-in FastAPI local gallery (Search & Gallery, Script Matcher, Add & Sync) plus on-demand KnowYourMeme/Reddit sync",
    ],
    architecture: [
      { layer: "Hybrid Index", detail: "SQLite WAL + FTS5 + ONNX MiniLM-L12-v2 embeddings cached under data/models/" },
      { layer: "CLI & Matcher", detail: "meme-indexer search, match-script, download, sync-classic, sync-trending, add-url" },
      { layer: "Web Gallery", detail: "FastAPI + Uvicorn serving local 3-tab UI on port 8765" },
    ],
    stack: ["Python 3.12", "SQLite FTS5", "fastembed ONNX", "FastAPI", "BeautifulSoup", "uv"],
    quickStart: [
      { label: "Clone & initialize index", command: "git clone https://github.com/kotakbulat/meme-indexer.git\ncd meme-indexer\nuv run meme-indexer init" },
      { label: "Search or launch gallery", command: "uv run meme-indexer search \"win\" --limit 5\nuv run meme-indexer serve --port 8765" },
    ],
    githubUrl: "https://github.com/kotakbulat/meme-indexer",
    repoName: "kotakbulat/meme-indexer",
    visualType: "meme-indexer",
  },
  {
    slug: "yt-style-analyzer",
    index: "10",
    title: "YouTube Style Analyzer",
    subtitle: "Offline + VLM pipeline reverse-engineering 107 viral videos",
    category: "Creator Tooling",
    featured: false,
    year: "2026",
    status: "Active Research",
    runtime: "Python + Colab VLM",
    summary:
      "Multi-stage research pipeline that measures editing cadence, cut lengths, WPM, silence percentage, audio spikes, and visual-verbal storytelling patterns across 107 analyzed videos from Benjamin, Dani, and Michael Reeves.",
    problem:
      "Generic 'YouTube advice' rarely quantifies pacing, intro cut density, or how high-performing creators weaponize brief silences and visual contradictions.",
    approach:
      "Stage 1 extracts deterministic video/audio/subtitle telemetry into SQLite; Stage 2 builds contact sheets for multimodal VLM review in Colab; Stage 3 aggregates everything into creator guides and a packaged AI storytelling skill.",
    highlights: [
      "Measured corpus across 107 videos (34 Benjamin, 30 Dani, 43 Michael Reeves) with medians, ranges, and signal scores",
      "Quantified the 'Zero Dead Air' engine: ~1.8%–2.3% median silence, 171–185 WPM, and 3.0–3.75s median shot lengths",
      "Includes complete markdown guides per creator plus aggregated VLM pattern digests",
      "Outputs a packaged yt-viral-storyteller AI skill ready for scriptwriting workflows",
    ],
    architecture: [
      { layer: "Stage 1 — Telemetry", detail: "scripts/stage1_extract.py extracting cut rates, WPM, silence %, spikes, and dB range" },
      { layer: "Stage 2 — VLM Prep", detail: "scripts/stage2_prepare_sheets.py + colab/yt_vlm_analyzer.ipynb for frame-level review" },
      { layer: "Stage 3 — Synthesis", detail: "scripts/stage3_aggregate.py generating guides/*.md and skills/yt-viral-storyteller/" },
    ],
    stack: ["Python", "SQLite", "Google Colab", "VLM", "Markdown Guides", "AI Skills"],
    quickStart: [
      { label: "Clone research repo", command: "git clone https://github.com/kotakbulat/yt-style-analyzer.git\ncd yt-style-analyzer" },
      { label: "Run pipeline stages", command: "python scripts/stage1_extract.py\npython scripts/stage2_prepare_sheets.py\npython scripts/stage3_aggregate.py" },
    ],
    githubUrl: "https://github.com/kotakbulat/yt-style-analyzer",
    repoName: "kotakbulat/yt-style-analyzer",
    visualType: "yt-style-analyzer",
  },
  {
    slug: "yt-downloader",
    index: "11",
    title: "YouTube Batch Downloader",
    subtitle: "Clean yt-dlp batch CLI for 720p reference corpora",
    category: "Creator Tooling",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Python CLI",
    summary:
      "Minimal, dependency-light Python wrapper around yt-dlp that batch-downloads YouTube reference videos at up to 720p MP4/M4A alongside English subtitles directly from a plain-text links file.",
    problem:
      "Building an offline editing-analysis corpus requires repeatable 720p downloads and matching subtitle tracks without memorizing fragile yt-dlp format strings.",
    approach:
      "Reads sanitized URL lists from links.txt (stripping UTF-8 BOMs, quotes, and comments) and runs standardized format selection with automatic English subtitle retrieval.",
    highlights: [
      "H.264/MP4 + M4A format preference capped at configurable resolution (default 720p)",
      "Automatic English subtitle download for downstream transcript and WPM pacing analysis",
      "Clean single-script design designed to feed directly into YouTube Style Analyzer",
    ],
    architecture: [
      { layer: "CLI Wrapper", detail: "download_youtube.py resolving links.txt, format templates, and subprocess yt-dlp calls" },
      { layer: "Input Manifest", detail: "links.txt supporting blank lines, # / ; comments, and UTF-8 BOM stripping" },
    ],
    stack: ["Python 3.10+", "yt-dlp", "ffmpeg"],
    quickStart: [
      { label: "Clone & run", command: "git clone https://github.com/kotakbulat/yt-downloader.git\ncd yt-downloader\npython download_youtube.py" },
      { label: "Custom links file", command: "python download_youtube.py path/to/links.txt" },
    ],
    githubUrl: "https://github.com/kotakbulat/yt-downloader",
    repoName: "kotakbulat/yt-downloader",
    visualType: "yt-downloader",
  },
  {
    slug: "mounting-bracket",
    index: "12",
    title: "CNC Mounting Bracket",
    subtitle: "Parametric 6061-T6 aluminum gusseted L-bracket in build123d",
    category: "CAD & Hardware",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Python / build123d CAD",
    summary:
      "Parametric mechanical CAD part scripted in Python with build123d for CNC 6061-T6 aluminum machining — complete with tapped M4×0.7 holes, ISO 273 clearance slots, gusset reinforcement, STEP, STL, SVG, and section renders.",
    problem:
      "Static GUI CAD files are difficult to diff, version-control, or adjust quickly when wall thicknesses and fastener standards change between fabrication processes.",
    approach:
      "Defines every structural dimension as named Python variables inside mounting_bracket.py and swaps thermoplastic heat-set inserts for CNC-appropriate tapped M4×0.7 pilot holes (Ø3.3 mm, 1.5×D engagement).",
    highlights: [
      "60.0 mm × 50.0 mm × 45.0 mm overall envelope with integrated reinforcing gusset, fillets, and chamfers",
      "CNC-ready fasteners: tapped M4×0.7 through-holes on vertical flange + ISO 273 Ø4.5 mm M4 clearance slots on base",
      "Exports neutral STEP, full/section STL meshes, vector SVG technical drawing, and PNG orthographic views",
    ],
    architecture: [
      { layer: "Parametric Script", detail: "mounting_bracket.py (build123d B-Rep geometry with named millimeter constants)" },
      { layer: "Manufacturing Exports", detail: "mounting_bracket.step, mounting_bracket.stl, mounting_bracket_section.stl, mounting_bracket.svg" },
    ],
    stack: ["Python", "build123d", "STEP", "STL", "SVG", "CNC 6061-T6"],
    quickStart: [
      { label: "Clone & regenerate CAD", command: "git clone https://github.com/kotakbulat/mounting-bracket.git\ncd mounting-bracket\npython mounting_bracket.py" },
    ],
    githubUrl: "https://github.com/kotakbulat/mounting-bracket",
    repoName: "kotakbulat/mounting-bracket",
    visualType: "mounting-bracket",
    images: [
      {
        src: "/images/projects/mounting-bracket-views.png",
        alt: "Orthographic and isometric multi-view render of the parametric CNC L-mounting bracket",
        caption: "Multi-view orthographic & isometric CAD export generated from build123d.",
      },
      {
        src: "/images/projects/mounting-bracket-section.png",
        alt: "Cross-section render of the CNC L-mounting bracket showing gusset and tapped M4 through-holes",
        caption: "Section cut verifying wall thickness, gusset geometry, and M4 fastener clearance.",
      },
    ],
  },
  {
    slug: "bluearchive-soulslike",
    index: "13",
    title: "KIVOTOS: PEROROZILLA",
    subtitle: "Offline Three.js 3D boss-raid action game with adaptive AI",
    category: "Web Games",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Browser WebGL (No Bundler)",
    summary:
      "Third-person boss-raid game inspired by Blue Archive and Soulslike combat responsiveness. Switch live between 3 squad members against a 2-phase Perorozilla raid boss that tracks 13 player habits and adapts in real time.",
    problem:
      "Browser-based 3D action prototypes often rely on complex bundler toolchains and static enemy scripts that never react to how the player actually fights.",
    approach:
      "Vendors Three.js 0.188 and GLB models locally for zero-build offline play via ES import maps, pairing Active Reload, i-frame Dodge Roll, and EX tactical counters with a 13-habit Adaptation Engine and post-match Memory Dossier.",
    highlights: [
      "Live 3-character squad switching (Yuuka, Hasumi, Suzumi) with role-authentic bot AI piloting teammates",
      "Third-person gunplay with weakpoint damage, Active Reload timing, i-frame Dodge Roll, and Perfect Dodge",
      "Shared EX gauge counters (Barrier vs Beams, Flashbang vs Gold Charges, Piercing Rail vs Mini-Peroros)",
      "Perorozilla 2-phase boss with 13-habit Adaptation Engine, diegetic callouts, cross-retry memory, and ?demo mode",
    ],
    architecture: [
      { layer: "Engine & Assets", detail: "src/engine/ — scene, arena, GLB loader, camera, input, VFX, and vendored Three.js 0.188" },
      { layer: "Combat & Squad", detail: "src/combat/ — characters, weapons, squad coordination, bot AI, and CombatResolver" },
      { layer: "Boss & Adaptation", detail: "src/boss/ — Perorozilla 2-phase loop, attack catalog, minions, and 13-habit adaptation engine" },
      { layer: "UI & Audio", detail: "src/ui/ (Schale HUD & Memory Dossier) + src/audio/ (procedural Web Audio SFX & 2-phase synth-rock)" },
    ],
    stack: ["JavaScript", "Three.js 0.188", "GLB Models", "Web Audio API", "HTML5"],
    quickStart: [
      { label: "Clone & run offline server", command: "git clone https://github.com/kotakbulat/bluearchive-soulslike.git\ncd bluearchive-soulslike\nnode notes/serve.cjs" },
      { label: "Open game or auto demo", command: "http://127.0.0.1:8123\nhttp://127.0.0.1:8123/?demo" },
    ],
    githubUrl: "https://github.com/kotakbulat/bluearchive-soulslike",
    repoName: "kotakbulat/bluearchive-soulslike",
    visualType: "bluearchive-soulslike",
  },
  {
    slug: "grand-metropolis",
    index: "14",
    title: "Grand Metropolis",
    subtitle: "Zero-dependency Art Deco multiplayer board game & WS server",
    category: "Web Games",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Node.js ESM + Canvas 2D",
    summary:
      "Heirloom Art Deco 40-space tabletop property-trading game built for private-room multiplayer with zero npm dependencies and zero build step — featuring a pure-Node RFC 6455 WebSocket server, AI rivals, and a bonus Wkwkland Indonesia perks mode.",
    problem:
      "Browser board games usually pull in bulky framework stacks, external databases, or public lobby clutter just to host a private match with friends.",
    approach:
      "Runs shared authoritative ES module rules across both a custom pure-Node WebSocket server and local offline mode, paired with 6-character private invite codes, reconnect tokens, live chat, and a high-DPI Canvas 2D board.",
    highlights: [
      "Full 40-space rules: GO bonus, triple doubles to Jail, live auctions, color-group double rent, hotels, mortgaging, and trading",
      "Private rooms only: 6-character codes, /?room=CODE invite links, host lock, kick, session-token reconnect, and AI bot backfill",
      "Custom zero-dependency RFC 6455 WebSocket server (server/ws.js) and private room manager (server/rooms.js)",
      "Bonus Wkwkland Indonesia perks dataset, reactive player style tags, procedural Web Audio SFX, and automated test suite",
    ],
    architecture: [
      { layer: "Shared Rules & AI", detail: "shared/engine.js, shared/ai.js, shared/board-data.js, shared/wkwkland-data.js" },
      { layer: "Multiplayer Server", detail: "server.js (static HTTP) + server/ws.js (RFC 6455 WS) + server/rooms.js" },
      { layer: "Canvas & UI", detail: "public/js/board-renderer.js, audio.js, net.js, ui.js, main.js" },
    ],
    stack: ["Node.js ESM", "WebSockets (RFC 6455)", "Canvas 2D", "Web Audio API", "Vanilla JS"],
    quickStart: [
      { label: "Clone & launch (no npm install)", command: "git clone https://github.com/kotakbulat/grand-metropolis.git\ncd grand-metropolis\nnpm start" },
      { label: "Run verification suite", command: "npm test" },
    ],
    githubUrl: "https://github.com/kotakbulat/grand-metropolis",
    repoName: "kotakbulat/grand-metropolis",
    visualType: "grand-metropolis",
  },
  {
    slug: "ai-mind-map",
    index: "15",
    title: "AI Anatomy",
    subtitle: "Interactive visual map of AI mechanics, pipelines & lineage",
    category: "AI & Vision",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Browser (Zero Dependencies)",
    summary:
      "Interactive zero-dependency web atlas explaining how modern AI works end-to-end across 3 synchronized views: Bilateral Mind Map, 7-Stage Pipeline Flow, and Chronological Tech Lineage — spanning 10 domain categories.",
    problem:
      "Learning how tokens, training objectives, architectures, post-training, and agents connect across AI history is fragmented across textbooks, blog posts, and papers.",
    approach:
      "Encodes the full concept graph, pipeline stages, and derivation links in a static ES/JS dataset rendered with custom layout algorithms, SVG Bezier edges, a synchronized minimap, instant search, and a guided auto-play tour.",
    highlights: [
      "3 synchronized view modes switched with keys 1/2/3: Bilateral Mind Map, End-to-End Flow, and Tech Lineage",
      "Toggleable Derived From (amber) and Gave Rise To (cyan) derivation arrows with interactive hover tooltips (key D)",
      "Instant concept search (/), smooth drag-to-pan, wheel zoom, fit-to-view (F), and interactive minimap HUD",
      "Step-by-step auto-play Guided Tour, slide-over concept inspector drawer, and dark/light theme toggle",
    ],
    architecture: [
      { layer: "Knowledge Graph", detail: "data/ai-map-data.js — 10 categories, 7 pipeline stages, concept nodes, and lineage edges" },
      { layer: "Layout & Renderer", detail: "js/layout.js (tree/pipeline/lineage) + js/renderer.js (DOM nodes, SVG Bezier edges, minimap)" },
      { layer: "App & Inspector", detail: "js/app.js (shortcuts, search, zoom, guided tour) + js/inspector.js (detail drawer)" },
    ],
    stack: ["HTML5", "CSS3", "Vanilla JS", "SVG Bezier Graph", "Zero Build"],
    quickStart: [
      { label: "Clone & serve statically", command: "git clone https://github.com/kotakbulat/ai-mind-map.git\ncd ai-mind-map\npython -m http.server 8080" },
    ],
    githubUrl: "https://github.com/kotakbulat/ai-mind-map",
    repoName: "kotakbulat/ai-mind-map",
    visualType: "ai-mind-map",
  },
  {
    slug: "screen-translator",
    index: "16",
    title: "Screen Translator",
    subtitle: "Android floating-overlay CJK OCR & multi-provider translator",
    category: "Android & Mobile",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Android 8+ (Kotlin / Compose)",
    summary:
      "Native Android floating-overlay translator that captures any screen via MediaProjection, runs on-device Google ML Kit OCR for Chinese and Japanese text, matches underlying colors, and overlays English translations via Google Online, BYOK DeepL, or offline ML Kit.",
    problem:
      "Translating manga, games, or mobile UI text in Chinese or Japanese normally requires switching apps, cropping screenshots manually, and losing visual reading flow.",
    approach:
      "Combines a draggable foreground floating bubble with on-device ML Kit CJK recognition, background color sampling for natural inline overlay cards, an LRU translation cache, and selectable online/BYOK/offline providers.",
    highlights: [
      "Always-available draggable floating trigger bubble with inline color-matched overlay rendering",
      "Bundled Google ML Kit Chinese and Japanese OCR recognizers with noise filtering (TextFilter.kt)",
      "3 providers: zero-key Google Online, BYOK DeepL API (in-app SharedPreferences), and 100% offline ML Kit Translate",
      "Unit tested JUnit suites for text filtering, LRU cache, and translation clients",
    ],
    architecture: [
      { layer: "Capture & Overlay", detail: "ScreenCapturer.kt (MediaProjection) + FloatingButtonController + TranslationOverlayView" },
      { layer: "OCR & Styling", detail: "OcrEngine.kt (ML Kit CJK), TextFilter.kt, and ColorSampler.kt for background-matched pills" },
      { layer: "Translation Layer", detail: "TranslationEngine.kt, GoogleTranslateClient, DeepLTranslateClient, and TranslationCache" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "ML Kit OCR", "ML Kit Translate", "MediaProjection"],
    quickStart: [
      { label: "Clone & build debug APK", command: "git clone https://github.com/kotakbulat/screen-translator.git\ncd screen-translator\n./gradlew assembleDebug" },
      { label: "Run unit tests", command: "./gradlew testDebugUnitTest" },
    ],
    githubUrl: "https://github.com/kotakbulat/screen-translator",
    repoName: "kotakbulat/screen-translator",
    visualType: "screen-translator",
  },
  {
    slug: "tactical-operator",
    index: "17",
    title: "Tactical Operator",
    subtitle: "Offline Android mapping & multi-transport mesh comms app",
    category: "Android & Mobile",
    featured: false,
    year: "2026",
    status: "Open Source",
    runtime: "Android 8+ (Kotlin / Compose)",
    summary:
      "Offline-first Android situational awareness and field communications suite combining MBTiles/DEM mapping, GNSS integrity monitoring with Pedestrian Dead Reckoning, and multi-radio mesh routing across BLE, Meshtastic, USB LoRa, Wi-Fi Aware, and Wi-Fi P2P.",
    problem:
      "Disconnected field teams lose mapping, positioning trust, and team coordination the moment cellular networks drop or GNSS signals degrade.",
    approach:
      "Unifies local MBTiles and SRTM DEM (.hgt) terrain archives with a multi-transport MeshCoordinator, real-time GNSS spoofing checks, compass + PDR dead reckoning fallback, and persistent foreground operations backed by a local database.",
    highlights: [
      "Offline MBTiles map rendering and SRTM DEM (.hgt) terrain elevation lookups with zero network dependency",
      "Multi-transport MeshCoordinator: BLE Mesh, Meshtastic BLE + codec, USB LoRa serial, Wi-Fi Aware, and Wi-Fi P2P bridge",
      "GNSS integrity/spoofing monitor with compass heading and Pedestrian Dead Reckoning (PDR) fallback",
      "4 Compose screens (Map, Comms, Team, Radio Hardware) plus 6 JUnit test suites",
    ],
    architecture: [
      { layer: "Mesh Transports", detail: "MeshCoordinator, BleMeshTransport, MeshtasticBleTransport/Codec, UsbLoraTransport, WifiAware & WifiP2p" },
      { layer: "Maps & Sensors", detail: "MbTilesSource, DemElevationSource, GnssIntegrityMonitor, CompassTracker, DeadReckoningTracker" },
      { layer: "UI & Persistence", detail: "MapScreen, CommsScreen, TeamScreen, RadioHardwareScreen, TacticalDatabase, TacticalOpsService" },
    ],
    stack: ["Kotlin", "Jetpack Compose", "BLE Mesh", "Meshtastic", "USB LoRa", "Wi-Fi Aware", "MBTiles"],
    quickStart: [
      { label: "Clone & build debug APK", command: "git clone https://github.com/kotakbulat/tactical-operator.git\ncd tactical-operator\n./gradlew assembleDebug" },
      { label: "Run all 6 unit test suites", command: "./gradlew testDebugUnitTest" },
    ],
    githubUrl: "https://github.com/kotakbulat/tactical-operator",
    repoName: "kotakbulat/tactical-operator",
    visualType: "tactical-operator",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
