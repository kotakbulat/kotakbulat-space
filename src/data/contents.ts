export interface ContentItem {
  slug: string;
  tag: "Deep Dive" | "Workflow" | "Research" | "Architecture";
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  relatedProjectSlug?: string;
  videoUrl?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const CONTENTS: ContentItem[] = [
  {
    slug: "reverse-engineering-four-daws-in-the-browser",
    tag: "Architecture",
    title: "Synthesizing FL Studio, Ableton, Logic & BandLab into One Web DAW",
    excerpt:
      "How SONIQ STUDIO combines pattern beatmaking, horizontal signal chains, linear arrangement, and zero-install Web Audio DSP inside a single React app.",
    date: "2026-12-27",
    readTime: "6 min read",
    relatedProjectSlug: "web-daw",
    sections: [
      {
        heading: "Why one DAW paradigm never fits every stage",
        paragraphs: [
          "Starting a beat feels fastest in FL Studio's step sequencer and piano roll. Shaping tone feels clearest in Ableton Live's left-to-right Device Rack. Finishing a song thrives on Logic Pro's cycle-loop timeline and vertical console faders. Sharing an idea benefits from BandLab's zero-install immediacy.",
          "Instead of copying one tool screen-for-screen, SONIQ STUDIO maps each creative phase to the UI pattern that handles it best while keeping a single shared Web Audio DSP graph underneath.",
        ],
      },
      {
        heading: "Signal flow from clip to master bus",
        paragraphs: [
          "Every note and sample routes through a deterministic per-track ChannelStrip before hitting the master bus EQ, compressor, and limiter.",
        ],
        bullets: [
          "PolySynth (dual oscillator + sub), 2-operator FM keys, 808 bass, and an 8-pad synthesized drum kit",
          "Bypassable insert strip: EQ3 → WaveShaper Drive → BiquadFilter → Chorus → Delay → Reverb",
          "OfflineAudioContext rendering for crisp 16-bit WAV bounces alongside MIDI export",
        ],
      },
      {
        heading: "Adding an optional Python reverse-engineering backend",
        paragraphs: [
          "When you want deeper spectral inspection than the browser offers, the optional server/ analyzer runs locally in Python to inspect reference audio and feed structural clues back into the DAW session.",
        ],
      },
    ],
  },
  {
    slug: "analyzing-107-viral-youtube-videos",
    tag: "Research",
    title: "What 107 Viral YouTube Videos Taught Me About Pacing & Silence",
    excerpt:
      "Deterministic telemetry and VLM frame analysis across Benjamin, Dani, and Michael Reeves reveal the numbers behind 'zero dead air' storytelling.",
    date: "2026-12-16",
    readTime: "7 min read",
    relatedProjectSlug: "yt-style-analyzer",
    sections: [
      {
        heading: "Moving from intuition to offline measurements",
        paragraphs: [
          "Rather than guessing why retention stays high in long-form technical comedy videos, I built a 3-stage offline pipeline: stage1_extract.py computes cut rates, shot lengths, WPM, silence percentage, audio spikes, and dynamic range directly from local MP4 + SRT files.",
          "Across 107 videos (34 Benjamin, 30 Dani, 43 Michael Reeves), median durations sat tightly between 10.3 and 12.3 minutes — with intro cut density spiking far above the body average.",
        ],
      },
      {
        heading: "Key corpus benchmarks",
        paragraphs: [
          "Even though finance commentary, indie game dev, and hardware robotics look completely unrelated on the surface, their pacing signatures converged remarkably closely:",
        ],
        bullets: [
          "Silence ratio hovers near 1.78%–2.29% — meaning nearly all breathing gaps are cut, turning 0.5–2.4s pauses into deliberate comedic punches",
          "Speech pace stays brisk at 171.5–184.95 WPM, with Benjamin peaking at 197 WPM in the opening 30 seconds",
          "Median shot length sits at 3.0–3.75 seconds across all three channels",
          "Every creator pairs high technical competence with a low-status, self-deprecating persona and visual-verbal contradiction",
        ],
      },
      {
        heading: "Turning data into reusable workflow skills",
        paragraphs: [
          "Stage 3 aggregates the quantitative stats and Colab VLM contact-sheet digests into three channel playbooks and a packaged yt-viral-storyteller AI skill that can critique scripts before recording.",
        ],
      },
    ],
  },
  {
    slug: "local-first-visual-speech-recognition",
    tag: "Deep Dive",
    title: "Building a 7-Language Visual-Only Lip Reader on Consumer Hardware",
    excerpt:
      "How affine mouth-ROI alignment, visual-VAD chunking, and cached CTC logits make multilingual lip-reading practical inside a local web studio.",
    date: "2026-12-20",
    readTime: "5 min read",
    relatedProjectSlug: "lip-reader",
    sections: [
      {
        heading: "Why preprocessing matters more than the UI",
        paragraphs: [
          "Visual speech models are famously sensitive to head rotation, scale drift, and frame rate mismatches. LipLens standardizes every video or webcam recording to 25 fps H.264, aligns 4 MediaPipe landmarks to the exact Auto-AVSR mean face template, and crops a stabilized 88×88 grayscale mouth ROI.",
        ],
      },
      {
        heading: "Keeping VRAM sane across 7 languages",
        paragraphs: [
          "English runs entirely on CPU via an INT8 quantized ONNX export (~194 MB), making first-run verification effortless. The other six languages (Chinese, Japanese, Indonesian, French, Arabic, Russian) load fp16 CUDA PyTorch models one at a time and automatically evict VRAM on language switch.",
        ],
        bullets: [
          "Cached logits.npz enables sub-100 ms switching between Greedy and N-best Prefix Beam Search decoding",
          "Pure visual-VAD detects lip-motion stillness valleys so long videos split cleanly within the 480-frame limit",
          "Optional BYOK LLM post-processing repairs visually ambiguous homophemes without touching the audio track",
        ],
      },
    ],
  },
  {
    slug: "offline-bilingual-meme-search-for-editors",
    tag: "Workflow",
    title: "Why I Built an Offline Bilingual Meme Indexer for Video Editing",
    excerpt:
      "Combining SQLite FTS5 with multilingual ONNX embeddings lets Indonesian and English video scripts automatically surface fitting meme beats.",
    date: "2026-12-25",
    readTime: "4 min read",
    relatedProjectSlug: "meme-indexer",
    sections: [
      {
        heading: "Keyword search misses situational humor",
        paragraphs: [
          "When editing a fast-paced script, you rarely remember the exact title of a meme — you remember the vibe, emotion, or ironic contrast. And if your script mixes Indonesian narration with global internet memes, plain keyword matching breaks immediately.",
        ],
      },
      {
        heading: "Hybrid retrieval with zero cloud latency",
        paragraphs: [
          "By combining SQLite FTS5 with a cached local ONNX multilingual embedding model (paraphrase-multilingual-MiniLM-L12-v2), queries work in both Indonesian and English without internet access.",
        ],
        bullets: [
          "match-script automatically inserts [MEME-PICT] suggestions at configurable WPM and 15–30 second spacing",
          "Curated starter pack ships with short usage guides (<= 20 words) so editors can scan options quickly",
          "Optional on-demand KnowYourMeme and Reddit sync keeps the local archive fresh",
        ],
      },
    ],
  },
];

export function getContentBySlug(slug: string): ContentItem | undefined {
  return CONTENTS.find((c) => c.slug === slug);
}
