// src/app/features/page.tsx
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import FeatureNav from "@/components/FeatureNav";
import Link from "next/link";
import {
  BookOpen,
  Mic,
  Languages,
  StickyNote,
  MessageCircle,
  Target,
  Sparkles,
  TrendingUp,
  Zap,
  Volume2,
} from "lucide-react";

export default async function FeaturesPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/dashboard");
  }

  return (
    <AppShell>
      <div className="min-h-screen bg-gradient-to-b from-bgStart via-[#0d1238] to-bgStart text-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full filter blur-[120px]"></div>
          <div className="absolute top-1/3 right-20 w-96 h-96 bg-blue-600 rounded-full filter blur-[120px]"></div>
          <div className="absolute bottom-20 left-1/4 w-80 h-80 bg-indigo-600 rounded-full filter blur-[120px]"></div>
        </div>

        <main className="max-w-7xl mx-auto px-6 py-12 space-y-12 relative z-10">
          {/* ============================== HEADER ============================== */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl backdrop-blur-sm border border-purple-500/30">
                <BookOpen size={32} className="text-purple-400" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Tính năng học tập thông minh
              </h1>
            </div>
            <p className="mt-3 text-gray-300 text-lg max-w-3xl mx-auto">
              Dựa vào AI để dịch, phân tích, luyện nói và xây dựng lộ trình JLPT cá nhân hóa.
            </p>

            {/* Nút menu điều hướng */}
            <FeatureNav />
          </div>

          {/* ============================== 1. DỊCH JP → VI ============================== */}
          <section className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl space-y-6 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl">
                <Languages size={28} className="text-indigo-400" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Dịch JP → VI + Phân tích ngữ pháp
              </h2>
            </div>
            <p className="text-gray-300 text-lg ml-14">
              Ngữ cảnh rõ ràng, sắc thái tự nhiên. Dán câu hoặc tải audio, hệ thống sẽ làm nổi bật cấu trúc và giải thích từng điểm ngữ pháp.
            </p>

            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="bg-gradient-to-br from-[#1f2937] to-[#151e2e] p-6 rounded-2xl space-y-4 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <Sparkles size={20} className="text-indigo-400" />
                  <h3 className="font-semibold text-lg">Văn bản & Âm thanh</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">✓</span>
                    <span>Highlight cấu trúc + cách dùng</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">✓</span>
                    <span>Tạo thẻ từ ngay từ câu</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">✓</span>
                    <span>Gợi ý biến thể câu</span>
                  </p>
                </div>
                <div className="flex flex-col space-y-3 pt-2">
                  <Link href="/translate">
                    <button className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-indigo-500/50">
                      Dùng thử dịch nhanh
                    </button>
                  </Link>
                  <Link href="/translate?example=true">
                    <button className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600/30 to-purple-600/30 hover:from-indigo-600/50 hover:to-purple-600/50 border border-indigo-500/30 hover:border-indigo-500/50 transition-all duration-300">
                      Xem ví dụ
                    </button>
                  </Link>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1f2937] to-[#151e2e] p-6 rounded-2xl border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300">
                <h3 className="text-sm text-indigo-300 mb-4 font-medium flex items-center gap-2">
                  <BookOpen size={16} />
                  Ví dụ câu
                </h3>
                <div className="space-y-3">
                  <p className="text-white text-lg font-medium">日本語を勉強しています。</p>
                  <div className="flex items-center gap-2 text-gray-300">
                    <span className="text-indigo-400">→</span>
                    <span>Mình đang học tiếng Nhật.</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#1f2937] to-[#151e2e] p-6 rounded-2xl space-y-4 border border-indigo-500/20 hover:border-indigo-500/40 transition-all duration-300">
                <div>
                  <h3 className="text-sm text-indigo-300 mb-3 font-medium flex items-center gap-2">
                    <Zap size={16} />
                    Giải thích
                  </h3>
                  <p className="text-white">
                    <span className="text-indigo-400 font-medium">〜ています:</span> thì hiện tại tiếp diễn
                  </p>
                </div>
                <div>
                  <h3 className="text-sm text-indigo-300 mb-3 font-medium flex items-center gap-2">
                    <Volume2 size={16} />
                    Âm thanh
                  </h3>
                  <p className="text-gray-300 text-sm">Phát âm mẫu + tốc độ chậm</p>
                </div>
              </div>
            </div>
          </section>

          {/* ============================== 2. THẺ GHI NHỚ ============================== */}
          <section className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl grid md:grid-cols-2 gap-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10">
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
                  <StickyNote size={28} className="text-purple-400" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Thẻ ghi nhớ
                </h2>
              </div>
              <p className="text-gray-300 text-lg ml-14">
                Bài học ngắn, ví dụ rõ ràng. Mỗi bài gồm giải thích, ví dụ có âm thanh và bài tập nhỏ.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-4">
                <Link href="/flashcards?filter=grammar">
                  <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-4 rounded-xl text-center border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                    <p className="text-sm text-purple-300 mb-2">Ngữ pháp</p>
                    <p className="text-white font-medium">〜てもいいですか</p>
                  </div>
                </Link>
                <Link href="/flashcards?filter=vocabulary">
                  <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-4 rounded-xl text-center border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                    <p className="text-sm text-purple-300 mb-2">Từ vựng</p>
                    <p className="text-white font-medium">約束 (やくそく)</p>
                  </div>
                </Link>
                <Link href="/flashcards?filter=sentence-patterns">
                  <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 p-4 rounded-xl text-center border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                    <p className="text-sm text-purple-300 mb-2">Mẫu câu</p>
                    <p className="text-white font-medium">駅はどこですか。</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={24} className="text-purple-400" />
                <h3 className="text-xl font-bold">Ôn tập cách quãng thông minh</h3>
              </div>
              <p className="text-gray-300">
                Thêm thủ công hoặc gói miễn phí, để AI tạo thẻ + ví dụ ở gói cao cấp.
              </p>
              <div className="space-y-3 pt-2">
  <button className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/30 transition-all duration-300 text-left font-medium cursor-default">
    📅 Lịch ôn tập SRS
  </button>

  <button className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/30 transition-all duration-300 text-left font-medium cursor-default">
    📊 Độ thành thạo từng thẻ
  </button>

  <Link href="/flashcards" className="block">
    <button className="w-full px-5 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 text-left font-medium">
      ✨ Tạo thẻ từ câu
    </button>
  </Link>
</div>


            </div>
          </section>

          {/* ============================== 3. ROLE-PLAY & LUYỆN NÓI ============================== */}
          <section className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/10 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-xl">
                  <MessageCircle size={28} className="text-pink-400" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                  Role-play
                </h2>
              </div>
              <p className="text-gray-300 ml-14">
                Nhập vai tự nhiên với phản hồi AI. Chọn bối cảnh như quán ăn, ga tàu, cửa hàng...
              </p>
              <div className="mt-6 space-y-3">
                <Link href="/roleplay?scenario=restaurant" className="block">
                  <div className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 p-4 rounded-xl border border-pink-500/30 hover:border-pink-500/50 transition-all duration-300 cursor-pointer hover:scale-105">
                    <p className="text-white font-medium mb-1">ご注文はお決まりですか。</p>
                    <p className="text-gray-300 text-sm">— Bạn đã chọn món chưa?</p>
                  </div>
                </Link>
                <Link href="/roleplay?scenario=station" className="block">
                  <div className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 p-4 rounded-xl border border-pink-500/30 hover:border-pink-500/50 transition-all duration-300 cursor-pointer hover:scale-105">
                    <p className="text-white font-medium mb-1">新宿までいくらですか。</p>
                    <p className="text-gray-300 text-sm">— Đến Shinjuku bao nhiêu?</p>
                  </div>
                </Link>
                <Link href="/roleplay?scenario=shop" className="block">
                  <div className="bg-gradient-to-br from-pink-600/20 to-rose-600/20 p-4 rounded-xl border border-pink-500/30 hover:border-pink-500/50 transition-all duration-300 cursor-pointer hover:scale-105">
                    <p className="text-white font-medium mb-1">これを試してもいいですか。</p>
                    <p className="text-gray-300 text-sm">— Mình thử cái này được không?</p>
                  </div>
                </Link>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 space-y-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl">
                  <Mic size={28} className="text-cyan-400" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Luyện nói
                </h2>
              </div>
              <p className="text-gray-300 ml-14">
                Ghi âm câu mẫu, nhận điểm phát âm, sửa lỗi và gợi ý chính khẩu hình.
              </p>
              <div className="mt-6 space-y-3">
                <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 p-4 rounded-xl border border-cyan-500/30 flex items-center gap-3">
                  <Volume2 size={20} className="text-cyan-400" />
                  <span className="text-white font-medium">Biểu đồ sóng + tốc độ chậm</span>
                </div>
                <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 p-4 rounded-xl border border-cyan-500/30 flex items-center gap-3">
                  <TrendingUp size={20} className="text-cyan-400" />
                  <span className="text-white font-medium">Điểm phát âm theo câu</span>
                </div>
                <div className="bg-gradient-to-br from-cyan-600/20 to-blue-600/20 p-4 rounded-xl border border-cyan-500/30 flex items-center gap-3">
                  <Zap size={20} className="text-cyan-400" />
                  <span className="text-white font-medium">Luyện lặp lại nhiều lần</span>
                </div>
              </div>
              <Link href="/speaking">
                <button className="mt-4 w-full px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50">
                  Bắt đầu luyện nói
                </button>
              </Link>
            </div>
          </section>

          {/* ============================== 4. LỘ TRÌNH JLPT ============================== */}
          <section className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                <Target size={28} className="text-emerald-400" />
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Lộ trình cá nhân hóa JLPT
              </h2>
            </div>
            <p className="text-gray-300 text-lg ml-14">
              Đặt cấp độ mục tiêu, hệ thống sẽ gợi ý bài học, từ vựng và lịch ôn.
            </p>
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              <Link href="/learning-path?tab=progress">
                <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 p-6 rounded-2xl text-center border border-emerald-500/30 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                  <p className="text-emerald-300 text-sm mb-3 font-medium">Tiến độ tổng</p>
                  <p className="text-white text-2xl font-bold">64%</p>
                  <p className="text-gray-300 text-sm mt-2">Hoàn thành mục tiêu N3</p>
                </div>
              </Link>
              <Link href="/learning-path?tab=streak">
                <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 p-6 rounded-2xl text-center border border-emerald-500/30 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                  <p className="text-emerald-300 text-sm mb-3 font-medium">Chuỗi ngày</p>
                  <p className="text-white text-2xl font-bold">7 ngày</p>
                  <p className="text-gray-300 text-sm mt-2">Liên tục</p>
                </div>
              </Link>
              <Link href="/learning-path?tab=daily">
                <div className="bg-gradient-to-br from-emerald-600/20 to-teal-600/20 p-6 rounded-2xl text-center border border-emerald-500/30 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                  <p className="text-emerald-300 text-sm mb-3 font-medium">Đề xuất hôm nay</p>
                  <p className="text-white text-lg font-bold">2 bài đọc</p>
                  <p className="text-gray-300 text-sm mt-2">10 từ + 1 hội thoại</p>
                </div>
              </Link>
            </div>
          </section>
        </main>
      </div>
    </AppShell>
  );
}