import {
  Braces, Package, Lock, KeyRound, Settings2, File, FileText, FileCode,
  FileArchive, FileSpreadsheet, Database, Terminal,
  Image as ImageIcon, Video, Music,
} from "lucide-react";
import { IoLogoJavascript, IoLogoReact } from "react-icons/io5";
import { BsFiletypeJson } from "react-icons/bs";
import { AiOutlinePython } from "react-icons/ai";
import {
  FaHtml5, FaCss3Alt, FaSass, FaJava, FaPhp, FaRust, FaSwift, FaVuejs,
  FaMarkdown, FaDocker, FaGitAlt,
} from "react-icons/fa";
import {
  SiTypescript, SiC, SiCplusplus, SiGo, SiRuby, SiKotlin, SiDart,
  SiSvelte, SiPrisma,
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

export const getFileIcon = (name = "") => {
  const lower = name.toLowerCase();

  const knownNames = {
    "package.json": { icon: Package, color: "text-emerald-400" },
    "package-lock.json": { icon: Lock, color: "text-zinc-500" },
    ".env": { icon: KeyRound, color: "text-lime-400" },
    ".env.local": { icon: KeyRound, color: "text-lime-400" },
    ".gitignore": { icon: FaGitAlt, color: "text-orange-500" },
    "dockerfile": { icon: FaDocker, color: "text-sky-500" },
  };

  if (knownNames[lower]) return knownNames[lower];

  const map = {
    js: { icon: IoLogoJavascript, color: "text-yellow-400" },
    mjs: { icon: IoLogoJavascript, color: "text-yellow-400" },
    cjs: { icon: IoLogoJavascript, color: "text-yellow-400" },
    jsx: { icon: IoLogoReact, color: "text-sky-400" },
    ts: { icon: SiTypescript, color: "text-blue-400" },
    tsx: { icon: IoLogoReact, color: "text-blue-600" },
    json: { icon: BsFiletypeJson, color: "text-amber-400" },
    css: { icon: FaCss3Alt, color: "text-violet-400" },
    scss: { icon: FaSass, color: "text-pink-400" },
    sass: { icon: FaSass, color: "text-pink-400" },
    html: { icon: FaHtml5, color: "text-orange-400" },
    htm: { icon: FaHtml5, color: "text-orange-400" },
    vue: { icon: FaVuejs, color: "text-green-500" },
    svelte: { icon: SiSvelte, color: "text-orange-600" },
    py: { icon: AiOutlinePython, color: "text-emerald-400" },
    java: { icon: FaJava, color: "text-red-500" },
    c: { icon: SiC, color: "text-blue-400" },
    h: { icon: SiC, color: "text-blue-300" },
    cpp: { icon: SiCplusplus, color: "text-blue-600" },
    cs: { icon: TbBrandCSharp, color: "text-purple-500" },
    go: { icon: SiGo, color: "text-cyan-500" },
    rs: { icon: FaRust, color: "text-orange-700" },
    php: { icon: FaPhp, color: "text-indigo-400" },
    rb: { icon: SiRuby, color: "text-red-600" },
    swift: { icon: FaSwift, color: "text-orange-500" },
    kt: { icon: SiKotlin, color: "text-purple-400" },
    dart: { icon: SiDart, color: "text-sky-500" },
    sh: { icon: Terminal, color: "text-green-500" },
    bat: { icon: Terminal, color: "text-green-500" },
    yml: { icon: Settings2, color: "text-rose-400" },
    yaml: { icon: Settings2, color: "text-rose-400" },
    toml: { icon: Settings2, color: "text-zinc-400" },
    xml: { icon: FileCode, color: "text-orange-400" },
    sql: { icon: Database, color: "text-emerald-500" },
    prisma: { icon: SiPrisma, color: "text-teal-500" },
    md: { icon: FaMarkdown, color: "text-sky-400" },
    mdx: { icon: FaMarkdown, color: "text-sky-400" },
    txt: { icon: FileText, color: "text-zinc-400" },
    log: { icon: FileText, color: "text-zinc-500" },
    pdf: { icon: FileText, color: "text-red-400" },
    csv: { icon: FileSpreadsheet, color: "text-green-600" },
    xlsx: { icon: FileSpreadsheet, color: "text-green-600" },
    png: { icon: ImageIcon, color: "text-pink-400" },
    jpg: { icon: ImageIcon, color: "text-pink-400" },
    jpeg: { icon: ImageIcon, color: "text-pink-400" },
    gif: { icon: ImageIcon, color: "text-pink-400" },
    svg: { icon: ImageIcon, color: "text-amber-500" },
    webp: { icon: ImageIcon, color: "text-pink-400" },
    ico: { icon: ImageIcon, color: "text-pink-400" },
    mp4: { icon: Video, color: "text-rose-400" },
    mp3: { icon: Music, color: "text-amber-500" },
    zip: { icon: FileArchive, color: "text-yellow-600" },
    rar: { icon: FileArchive, color: "text-yellow-600" },
    gz: { icon: FileArchive, color: "text-yellow-600" },
  };

  const ext = lower.split(".").pop();

  return map[ext] || { icon: File, color: "text-zinc-400" };
};


export const getFolderColor = (name = "") => {
  const key = name.toLowerCase();

  const map = {
    src: "text-sky-400",
    public: "text-emerald-400",
    images: "text-pink-400",
    img: "text-pink-400",
    assets: "text-pink-400",
    css: "text-violet-400",
    styles: "text-violet-400",
    js: "text-yellow-400",
    scripts: "text-yellow-400",
    components: "text-sky-400",
    pages: "text-sky-400",
    utils: "text-amber-400",
    hooks: "text-teal-400",
    node_modules: "text-zinc-600",
    dist: "text-zinc-500",
    build: "text-zinc-500",
  };

  return map[key] || "text-sky-400";
};
