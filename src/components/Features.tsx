"use client";
import { BookOpen, Target, Volume2, Zap, Languages, Headphones, StickyNote, LayoutDashboard, MessageCircle, Sparkles } from "lucide-react";

export default function Features() {
    return (
        <section className="bg-gradient-to-b from-[#0a0f2d] via-[#0d1238] to-[#0a0f2d] text-white py-20 px-6 relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600 rounded-full filter blur-[120px]"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-600 rounded-full filter blur-[120px]"></div>
            </div>

            <div className="max-w-6xl mx-auto space-y-20 relative z-10">

                {/* Giới thiệu */}
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg backdrop-blur-sm border border-purple-500/30">
                            <BookOpen size={24} className="text-purple-400" />
                        </div>
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Giới thiệu</h2>
                    </div>
                    <p className="text-gray-400 mb-8 ml-14">Khám phá cách học tiếng Nhật thông minh và hiệu quả</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Học tập theo mục tiêu */}
                        <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl space-y-5 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-lg">
                                    <Target size={20} className="text-emerald-400" />
                                </div>
                                <h3 className="text-xl font-bold">Học tập theo mục tiêu</h3>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Chọn mục tiêu học phù hợp để hệ thống cá nhân hóa nội dung và nhịp học.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600/30 to-blue-600/30 hover:from-purple-600/50 hover:to-blue-600/50 text-sm border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                                    JLPT N5–N2
                                </button>
                                <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600/30 to-blue-600/30 hover:from-purple-600/50 hover:to-blue-600/50 text-sm border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                                    Du lịch
                                </button>
                                <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600/30 to-blue-600/30 hover:from-purple-600/50 hover:to-blue-600/50 text-sm border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300 hover:scale-105">
                                    Giao tiếp hằng ngày
                                </button>
                            </div>
                        </div>

                        {/* Biểu ngữ điểm nổi bật */}
                        <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl space-y-5 border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-lg">
                                    <Sparkles size={20} className="text-pink-400" />
                                </div>
                                <h3 className="text-xl font-bold">Điểm nổi bật</h3>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Công nghệ AI kết hợp phương pháp học tập hiện đại.
                            </p>
                            <div className="grid grid-cols-1 gap-3">
                                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 hover:border-purple-500/50 transition-all duration-300">
                                    <Headphones size={18} className="text-purple-400" /> 
                                    <span className="text-sm font-medium">Âm thanh + văn bản</span>
                                </div>
                                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300">
                                    <StickyNote size={18} className="text-blue-400" /> 
                                    <span className="text-sm font-medium">Thẻ ghi nhớ AI</span>
                                </div>
                                <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-teal-600/20 to-emerald-600/20 border border-teal-500/30 hover:border-teal-500/50 transition-all duration-300">
                                    <LayoutDashboard size={18} className="text-teal-400" /> 
                                    <span className="text-sm font-medium">Dashboard trực quan</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tính năng cốt lõi */}
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg backdrop-blur-sm border border-amber-500/30">
                            <Zap size={24} className="text-amber-400" />
                        </div>
                        <h2 className="text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">Tính năng cốt lõi</h2>
                    </div>
                    <p className="text-gray-400 mb-8 ml-14">Trải nghiệm học tập toàn diện với công nghệ AI</p>
                    
                    <div className="grid md:grid-cols-3 gap-6">
                        {/* Card 1 */}
                        <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl space-y-5 border border-indigo-500/20 hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-2">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl">
                                    <Languages size={22} className="text-indigo-400" />
                                </div>
                                <h3 className="text-lg font-bold">JP ⇆ VI + giải thích</h3>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Dịch văn bản & âm thanh; làm nổi bật cấu trúc, sắc thái, biến thể câu.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600/30 to-purple-600/30 hover:from-indigo-600/50 hover:to-purple-600/50 text-sm font-medium border border-indigo-500/30 hover:border-indigo-500/50 transition-all duration-300 hover:scale-105 text-left">
                                    ✨ Highlight ngữ pháp
                                </button>
                                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600/30 to-purple-600/30 hover:from-indigo-600/50 hover:to-purple-600/50 text-sm font-medium border border-indigo-500/30 hover:border-indigo-500/50 transition-all duration-300 hover:scale-105 text-left">
                                    📝 Tạo thẻ từ câu
                                </button>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl space-y-5 border border-emerald-500/20 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-xl">
                                    <Target size={22} className="text-emerald-400" />
                                </div>
                                <h3 className="text-lg font-bold">Lộ trình cá nhân hóa</h3>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Tự động đề xuất từ vựng, ngữ pháp, bài đọc theo cấp độ N5–N2.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600/30 to-teal-600/30 hover:from-emerald-600/50 hover:to-teal-600/50 text-sm font-medium border border-emerald-500/30 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 text-left">
                                    🗓️ Lịch ôn tập thông minh
                                </button>
                                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600/30 to-teal-600/30 hover:from-emerald-600/50 hover:to-teal-600/50 text-sm font-medium border border-emerald-500/30 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105 text-left">
                                    🎯 Mục tiêu tuần
                                </button>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl space-y-5 border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/10 hover:-translate-y-2">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-xl">
                                    <MessageCircle size={22} className="text-pink-400" />
                                </div>
                                <h3 className="text-lg font-bold">Nhập vai tự nhiên</h3>
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Miễn phí: 3–5 kịch bản cơ bản. Cao cấp: ngữ cảnh không giới hạn, phản hồi AI.
                            </p>
                            <div className="flex flex-col gap-3">
                                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600/30 to-rose-600/30 hover:from-pink-600/50 hover:to-rose-600/50 text-sm font-medium border border-pink-500/30 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 text-left">
                                    🎤 Chấm phát âm tức thì
                                </button>
                                <button className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600/30 to-rose-600/30 hover:from-pink-600/50 hover:to-rose-600/50 text-sm font-medium border border-pink-500/30 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 text-left">
                                    💬 Hỗ trợ dịch cho người mới
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}