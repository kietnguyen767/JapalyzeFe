"use client";
import SmartSpeaking from "@/components/SmartSpeaking";
import FeatureNav from "@/components/FeatureNav";
import Link from "next/link";
import { ArrowLeft, Mic, Sparkles } from "lucide-react";

export default function SpeakingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0E17] via-[#0d1238] to-[#0B0E17] text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full filter blur-[120px]"></div>
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-blue-600 rounded-full filter blur-[120px]"></div>
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-pink-600 rounded-full filter blur-[120px]"></div>
      </div>

      <div className="relative z-10">
        <FeatureNav />

        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header Section */}
          <div className="mb-8">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gray-700/30 to-gray-600/30 hover:from-gray-700/50 hover:to-gray-600/50 text-white border border-gray-600/30 text-sm font-medium transition-all duration-300 hover:scale-105"
            >
              <ArrowLeft size={16} />
              <span>Quay lại Tính năng</span>
            </Link>
          </div>

          {/* Title Section */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl backdrop-blur-sm border border-cyan-500/30">
                <Mic size={32} className="text-cyan-400" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                スマートスピーキング
              </h1>
            </div>
            <p className="text-2xl text-gray-300 font-medium mb-2">
              Luyện nói thông minh
            </p>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Luyện tập phát âm, giao tiếp tiếng Nhật với AI thông minh. Nhận đánh giá chi tiết và cải thiện kỹ năng nói của bạn.
            </p>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
                  <Mic size={20} className="text-cyan-400" />
                </div>
                <h3 className="font-semibold text-white">Ghi âm trực tiếp</h3>
              </div>
              <p className="text-sm text-gray-400">Nói trực tiếp hoặc nhập văn bản để luyện tập</p>
            </div>

            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                  <Sparkles size={20} className="text-purple-400" />
                </div>
                <h3 className="font-semibold text-white">Đánh giá AI</h3>
              </div>
              <p className="text-sm text-gray-400">Nhận phản hồi chi tiết về phát âm và ngữ điệu</p>
            </div>

            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:scale-105">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-lg">
                  <ArrowLeft size={20} className="text-pink-400 rotate-180" />
                </div>
                <h3 className="font-semibold text-white">Hội thoại tương tác</h3>
              </div>
              <p className="text-sm text-gray-400">Thực hành với các tình huống giao tiếp thực tế</p>
            </div>
          </div>

          {/* Main Component */}
          <SmartSpeaking />

          {/* Tips Section */}
          <div className="mt-10 bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-purple-500/20">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Sparkles size={20} className="text-purple-400" />
              Mẹo luyện tập hiệu quả
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
              <div className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <p>Luyện tập đều đặn mỗi ngày 15-30 phút để cải thiện phát âm</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <p>Nghe và bắt chước cách phát âm của người bản xứ</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <p>Ghi âm và nghe lại để tự đánh giá tiến bộ của mình</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-purple-400 mt-0.5">✓</span>
                <p>Thực hành với nhiều tình huống giao tiếp khác nhau</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}