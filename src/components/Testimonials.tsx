"use client";
import { MessageCircle, Star } from "lucide-react";

export default function Testimonials() {
    const testimonials = [
        {
            level: "N3",
            text: "Lộ trình rõ ràng, dashboard giúp mình giữ nhịp.",
            user: "Linh, 6 tháng",
        },
        {
            level: "Du lịch",
            text: "Hội thoại thực tế, phản hồi nhanh.",
            user: "Nam, 3 tuần",
        },
        {
            level: "NS",
            text: "Dịch câu kèm giải thích làm mình hiểu sâu hơn.",
            user: "Huyền, 2 tháng",
        },
    ];

    return (
        <section className="bg-[#0a0f2d] text-white py-16 px-6">
            <div className="max-w-6xl mx-auto space-y-10">
                <h2 className="text-3xl font-bold">Đánh giá người dùng</h2>
                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#111827] p-6 rounded-2xl space-y-3 border border-gray-700"
                        >
                            <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-300">
                                <Star size={16} className="text-gray-400" /> {item.level}
                            </h3>
                            <p className="text-gray-200">“{item.text}”</p>
                            <p className="text-gray-400 text-sm">— {item.user}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
