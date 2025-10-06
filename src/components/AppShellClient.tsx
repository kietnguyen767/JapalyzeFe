// src/components/AppShellClient.tsx
"use client";

import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";
import type { User } from "@supabase/supabase-js";
import {
  BookOpen,
  Star,
  MessageSquare,
  Info,
  User as UserIcon,
  UserPlus,
} from "lucide-react";

export default function AppShellClient({
  children,
  user,
}: {
  children: React.ReactNode;
  user: User | null;
}) {
  return (
    <>
      {/* HEADER */}
      <nav
        className="fixed top-0 left-0 w-full px-6 py-4 shadow-md transition-all duration-500"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)",
          zIndex: 9999,
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md group-hover:shadow-blue-500/40 group-hover:scale-110 transition-all duration-300">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <Link
              href="/dashboard"
              className="text-xl font-bold text-white transition-all duration-300 group-hover:text-purple-400"
            >
              JapaLyze
            </Link>
          </div>

          {/* Menu */}
          <div className="hidden md:flex items-center space-x-6 text-gray-200">
            {[
              { href: "/features", icon: Star, label: "Tính năng" },
              { href: "/pricing", icon: MessageSquare, label: "Gói dịch vụ" },
              { href: "/testimonials", icon: Info, label: "Đánh giá" },
              { href: "/about", icon: BookOpen, label: "Giới thiệu" },
            ].map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className="group relative flex items-center gap-2 font-semibold text-gray-300 hover:text-blue-300 transition-transform duration-300 hover:scale-105"
              >
                <Icon
                  size={16}
                  className="text-gray-400 group-hover:text-blue-300 transition-colors"
                />
                {label}
              </Link>
            ))}
          </div>

          {/* Auth / User */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-gray-300 text-sm hidden md:block">
                  {user.email}
                </span>
                <div className="hover:scale-105 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)] transition-transform duration-300 rounded-lg">
                  <LogoutButton />
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/auth?tab=login"
                  className="flex items-center gap-2 font-semibold text-gray-200 hover:text-blue-300 transition-transform duration-300 hover:scale-105 rounded-lg px-2 py-1"
                >
                  <UserIcon size={16} className="text-gray-400" />
                  Đăng nhập
                </Link>

                {/* Nút Đăng ký có hiệu ứng glow pulse */}
                <Link
                  href="/auth?tab=register"
                  className="relative flex items-center gap-2 px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(236,72,153,0.6)] animate-none hover:animate-glowPulse"
                >
                  <UserPlus size={16} /> Đăng ký
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="pt-20">{children}</main>

      {/* FOOTER */}
      <footer className="mt-20 border-t border-gray-800 bg-[#0b1220]">
        <div className="container mx-auto px-6 lg:px-20 py-12">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} JapaLyze. All rights reserved.
          </p>
        </div>
      </footer>

      {/* 💡 Custom animation for glow pulse */}
      <style jsx global>{`
        @keyframes glowPulse {
          0% {
            box-shadow: 0 0 10px rgba(236, 72, 153, 0.4),
              0 0 20px rgba(168, 85, 247, 0.3);
          }
          50% {
            box-shadow: 0 0 25px rgba(236, 72, 153, 0.7),
              0 0 40px rgba(168, 85, 247, 0.6);
          }
          100% {
            box-shadow: 0 0 10px rgba(236, 72, 153, 0.4),
              0 0 20px rgba(168, 85, 247, 0.3);
          }
        }
        .animate-glowPulse {
          animation: glowPulse 1.8s ease-in-out infinite alternate;
        }
      `}</style>
    </>
  );
}
