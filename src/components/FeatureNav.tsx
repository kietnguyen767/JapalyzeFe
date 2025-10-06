// src/components/FeatureNav.tsx
"use client";

import Link from "next/link";
import { Languages, StickyNote, MessageCircle, Mic, Target } from "lucide-react";

export default function FeatureNav() {
  const navItems = [
    {
      href: "/translate",
      icon: Languages,
      label: "Dịch JP → VI",
      color: "from-purple-600 to-pink-600/30",
      hover: "hover:from-purple-600/50 hover:to-pink-600/50",
    },
    {
      href: "/flashcards",
      icon: StickyNote,
      label: "Thẻ ghi nhớ",
      color: "from-purple-600/30 to-pink-600/30",
      hover: "hover:from-purple-600/50 hover:to-pink-600/50",
    },
    {
      href: "/roleplay",
      icon: MessageCircle,
      label: "Role-play",
      color: "from-purple-600/30 to-pink-600/30",
      hover: "hover:from-purple-600/50 hover:to-pink-600/50",
    },
    {
      href: "/speaking",
      icon: Mic,
      label: "Luyện nói",
      color: "from-purple-600/30 to-pink-600/30",
      hover: "hover:from-purple-600/50 hover:to-pink-600/50",
    },
    {
      href: "/learning-path",
      icon: Target,
      label: "Lộ trình cá nhân",
      color: "from-purple-600/30 to-pink-600/30",
      hover: "hover:from-purple-600/50 hover:to-pink-600/50",
    },
  ];

  return (
    <div className="pt-8 flex flex-wrap justify-center gap-4">
      {navItems.map(({ href, icon: Icon, label, color, hover }) => (
        <Link
          key={href}
          href={href}
          className={`group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r ${color} border-transparent transition-all duration-300 hover:scale-105 hover:shadow-lg ${hover}`}
        >
          <Icon size={18} className="group-hover:rotate-12 transition-transform" />
          <span className="font-medium">{label}</span>
        </Link>
      ))}
    </div>
  );
}
