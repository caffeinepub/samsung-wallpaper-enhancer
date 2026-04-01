import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Shield, Sparkles, Terminal, Wifi } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const CYBER_WALLPAPERS = [
  {
    id: "matrix",
    label: "Matrix Code Rain",
    tag: "Matrix",
    src: "/assets/generated/cyber_matrix_green.dim_4320x7680.jpg",
    filename: "cyber_matrix_green_8k.jpg",
  },
  {
    id: "anonymous",
    label: "Anonymous Hacker",
    tag: "Hacker",
    src: "/assets/generated/cyber_anonymous_mask.dim_4320x7680.jpg",
    filename: "cyber_anonymous_mask_8k.jpg",
  },
  {
    id: "skull",
    label: "Circuit Skull",
    tag: "Malware",
    src: "/assets/generated/cyber_skull_circuit.dim_4320x7680.jpg",
    filename: "cyber_skull_circuit_8k.jpg",
  },
  {
    id: "terminal",
    label: "Terminal Hack",
    tag: "Shell",
    src: "/assets/generated/cyber_terminal_code.dim_4320x7680.jpg",
    filename: "cyber_terminal_code_8k.jpg",
  },
  {
    id: "lock",
    label: "Neon Padlock",
    tag: "Encrypt",
    src: "/assets/generated/cyber_lock_neon.dim_4320x7680.jpg",
    filename: "cyber_lock_neon_8k.jpg",
  },
  {
    id: "eye",
    label: "Digital Eye",
    tag: "Surveillance",
    src: "/assets/generated/cyber_digital_eye.dim_4320x7680.jpg",
    filename: "cyber_digital_eye_8k.jpg",
  },
  {
    id: "dragon",
    label: "Code Dragon",
    tag: "APT",
    src: "/assets/generated/cyber_dragon_code.dim_4320x7680.jpg",
    filename: "cyber_dragon_code_8k.jpg",
  },
  {
    id: "network",
    label: "Global Network",
    tag: "DDoS",
    src: "/assets/generated/cyber_world_network.dim_4320x7680.jpg",
    filename: "cyber_world_network_8k.jpg",
  },
];

const ZEDGE_PREMIUM_WALLPAPERS = [
  {
    id: "gold_liquid",
    label: "Gold Liquid Metal",
    tag: "Abstract",
    src: "/assets/generated/zedge_premium_gold_liquid.dim_4320x7680.jpg",
    filename: "zedge_gold_liquid_8k.jpg",
  },
  {
    id: "galaxy_nebula",
    label: "Galaxy Nebula",
    tag: "Space",
    src: "/assets/generated/zedge_premium_galaxy_nebula.dim_4320x7680.jpg",
    filename: "zedge_galaxy_nebula_8k.jpg",
  },
  {
    id: "neon_mandala",
    label: "Neon Mandala",
    tag: "Geometric",
    src: "/assets/generated/zedge_premium_neon_mandala.dim_4320x7680.jpg",
    filename: "zedge_neon_mandala_8k.jpg",
  },
  {
    id: "dark_ocean",
    label: "Dark Storm Ocean",
    tag: "Nature",
    src: "/assets/generated/zedge_premium_dark_ocean.dim_4320x7680.jpg",
    filename: "zedge_dark_ocean_8k.jpg",
  },
  {
    id: "mystic_forest",
    label: "Mystic Forest",
    tag: "Fantasy",
    src: "/assets/generated/zedge_premium_mystic_forest.dim_4320x7680.jpg",
    filename: "zedge_mystic_forest_8k.jpg",
  },
  {
    id: "lava_dragon",
    label: "Lava Dragon",
    tag: "Dark Fantasy",
    src: "/assets/generated/zedge_premium_lava_dragon.dim_4320x7680.jpg",
    filename: "zedge_lava_dragon_8k.jpg",
  },
  {
    id: "black_marble",
    label: "Black Gold Marble",
    tag: "Luxury",
    src: "/assets/generated/zedge_premium_black_marble.dim_4320x7680.jpg",
    filename: "zedge_black_marble_8k.jpg",
  },
  {
    id: "synthwave",
    label: "Synthwave Retro",
    tag: "Retrowave",
    src: "/assets/generated/zedge_premium_synthwave.dim_4320x7680.jpg",
    filename: "zedge_synthwave_8k.jpg",
  },
];

type Tab = "zedge" | "cyber";

function WallpaperCard({
  wp,
  i,
  accentClass,
}: {
  wp: (typeof ZEDGE_PREMIUM_WALLPAPERS)[0];
  i: number;
  accentClass: string;
}) {
  return (
    <motion.div
      key={wp.id}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.06 * i, ease: "easeOut" }}
      data-ocid={`wallpaper.item.${i + 1}`}
      className="cyber-card group flex flex-col rounded-xl overflow-hidden"
    >
      <div className="relative w-full" style={{ paddingBottom: "177.78%" }}>
        <img
          src={wp.src}
          alt={`${wp.label} 8K wallpaper`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-transparent to-transparent" />
        <div className="absolute top-2 left-2">
          <Badge
            className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded uppercase tracking-widest border-neon/50 bg-void/80 ${accentClass}`}
            variant="outline"
          >
            {wp.tag}
          </Badge>
        </div>
        <div className="absolute top-2 right-2">
          <Badge
            className="text-[9px] font-mono px-2 py-0.5 rounded uppercase tracking-widest border-cyan/40 bg-void/80 text-cyan"
            variant="outline"
          >
            8K
          </Badge>
        </div>
      </div>
      <div className="p-3 flex flex-col gap-2.5 bg-panel">
        <div>
          <p className="text-white/90 text-xs font-semibold tracking-tight leading-tight">
            {wp.label}
          </p>
          <p className="text-white/25 text-[10px] mt-0.5 font-mono">
            4320 × 7680 px
          </p>
        </div>
        <a
          href={wp.src}
          download={wp.filename}
          data-ocid={`wallpaper.download_button.${i + 1}`}
        >
          <Button
            size="sm"
            className="w-full gap-1.5 text-[11px] font-mono font-bold rounded-lg py-2 neon-btn"
          >
            <Download className="w-3 h-3" />
            Download 8K
          </Button>
        </a>
      </div>
    </motion.div>
  );
}

export default function App() {
  const year = new Date().getFullYear();
  const [activeTab, setActiveTab] = useState<Tab>("zedge");

  const wallpapers =
    activeTab === "zedge" ? ZEDGE_PREMIUM_WALLPAPERS : CYBER_WALLPAPERS;
  const accentClass = activeTab === "zedge" ? "text-amber-400" : "text-neon";

  return (
    <div className="min-h-screen flex flex-col bg-void">
      <div className="pointer-events-none fixed inset-0 z-0 scanlines" />

      {/* Header */}
      <header className="relative z-10 border-b border-neon/20 py-5 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-neon" />
            <span className="font-mono text-neon font-bold tracking-widest text-sm uppercase">
              Cyber<span className="text-cyan">Sec</span>
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-neon/40">
            <Wifi className="w-3 h-3" />
            <span>8K · 4320×7680</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 px-4 py-12 max-w-6xl mx-auto w-full">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-neon/30 bg-neon/5">
            <Terminal className="w-3 h-3 text-neon" />
            <span className="font-mono text-neon text-[11px] tracking-widest uppercase">
              Android Wallpapers
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
            <span className="text-white">Premium </span>
            <span className="text-neon glow-text">8K</span>
            <span className="text-white"> Wallpapers</span>
          </h1>
          <p className="text-white/35 text-sm font-mono">
            [DARK · ULTRA HD · ANDROID OPTIMIZED · FREE DOWNLOAD]
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-3 mb-10">
          <button
            type="button"
            onClick={() => setActiveTab("zedge")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest border transition-all duration-200 ${
              activeTab === "zedge"
                ? "bg-amber-400/10 border-amber-400/60 text-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.25)]"
                : "border-white/10 text-white/30 hover:text-white/60 hover:border-white/20"
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Zedge Premium
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("cyber")}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-widest border transition-all duration-200 ${
              activeTab === "cyber"
                ? "bg-neon/10 border-neon/60 text-neon shadow-[0_0_12px_rgba(0,255,136,0.2)]"
                : "border-white/10 text-white/30 hover:text-white/60 hover:border-white/20"
            }`}
          >
            <Terminal className="w-3 h-3" />
            Cybersecurity
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {wallpapers.map((wp, i) => (
            <WallpaperCard
              key={wp.id}
              wp={wp}
              i={i}
              accentClass={accentClass}
            />
          ))}
        </div>
      </main>

      <footer className="relative z-10 border-t border-neon/10 py-6 px-6 text-center mt-4">
        <p className="text-white/20 text-xs font-mono">
          © {year} · Built with ♥ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neon/50 hover:text-neon transition-colors underline underline-offset-2"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
