"use client";
import { Check, Sparkles, Circle } from "lucide-react";

export default function Pricing() {
    return (
        <section className="bg-[#0a0f2d] text-white py-16 px-6">
            <div className="max-w-6xl mx-auto space-y-10">
                <h2 className="text-3xl font-bold">Miễn phí vs Cao cấp</h2>
                <div className="grid md:grid-cols-2 gap-6">

                    {/* Miễn phí */}
                    <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                        <h3 className="flex items-center gap-2 text-lg font-semibold mb-3"><Circle size={18} className="text-gray-400" /> Miễn phí</h3>
                        <ul className="space-y-3">
                            <li className="px-4 py-2 rounded-lg bg-bgStart">Tự thêm thẻ thủ công</li>
                            <li className="px-4 py-2 rounded-lg bg-bgStart">Phản hồi đúng/sai cơ bản</li>
                            <li className="px-4 py-2 rounded-lg bg-bgStart">3–5 hội thoại cố định</li>
                        </ul>
                        <button className="w-full mt-4 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition">
                            Bắt đầu miễn phí
                        </button>
                    </div>

                    {/* Cao cấp */}
                    <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
                        <h3 className="flex items-center gap-2 text-lg font-semibold mb-3"><Sparkles size={18} className="text-gray-400" /> Cao cấp</h3>
                        <ul className="space-y-3">
                            <li className="px-4 py-2 rounded-lg bg-bgStart">AI tạo thẻ + ví dụ</li>
                            <li className="px-4 py-2 rounded-lg bg-bgStart">Phân tích lỗi chi tiết</li>
                            <li className="px-4 py-2 rounded-lg bg-bgStart">Hội thoại không giới hạn</li>
                        </ul>
                        <button className="w-full mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition font-semibold">
                            Nâng cấp Premium
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}
