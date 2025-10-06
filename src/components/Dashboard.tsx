"use client";
import { useEffect, useState } from "react";
import { PlayCircle, Languages, Target, Mic } from "lucide-react";

export default function Hero() {
    const [userEmail, setUserEmail] = useState<string | null>(null);

    useEffect(() => {
        const email = localStorage.getItem("userEmail");
        if (email) setUserEmail(email);
    }, []);

    return (
        <section className="bg-bgStart text-white py-16 px-6">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                {/* Left Side */}
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                        👋 Xin chào{" "}
                        <span className="bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                            {userEmail || "bạn"}
                        </span>
                        ! ようこそ！
                    </h1>
                    <p className="text-gray-300 mb-8">
                        Nền tảng học tiếng Nhật được AI cá nhân hóa: dịch câu, phân tích ngữ pháp, hội thoại nhập vai và lộ trình JLPT.
                    </p>

                    {/* CTA */}
                    <div className="flex items-center gap-4 mb-10">
                        <button className="flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90">
                            <PlayCircle size={20} /> Bắt đầu học
                        </button>
                        <button className="px-5 py-3 rounded-lg border border-gray-600 hover:bg-gray-800">
                            Khám phá tính năng
                        </button>
                    </div>

                    {/* Features mini */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg bg-bgStart text-center text-sm">
                            <Languages className="w-6 h-6 mb-2 text-blue-400" />
                            <p>Dịch JP ⇆ VI<br />với giải thích ngữ cảnh</p>
                        </div>
                        <div className="p-4 rounded-lg bg-bgStart text-center text-sm">
                            <Target className="w-6 h-6 mb-2 text-blue-400" />
                            <p>Lộ trình JLPT<br />cá nhân hóa</p>
                        </div>
                        <div className="p-4 rounded-lg bg-bgStart text-center text-sm">
                            <Mic className="w-6 h-6 mb-2 text-blue-400" />
                            <p>Hội thoại theo<br />ngữ cảnh</p>
                        </div>
                    </div>
                </div>

                {/* Right Side - Highlight Box */}
                <div className="bg-bgStart p-6 rounded-2xl space-y-6 border border-gray-700">
                    <h3 className="text-lg font-semibold text-gray-200">Highlight</h3>
                    <div className="flex justify-between text-gray-300">
                        <span>JLPT mục tiêu</span>
                        <span className="font-semibold text-white">N3</span>
                    </div>

                    {/* Progress */}
                    <div>
                        <div className="w-full bg-gray-700 h-2 rounded-full">
                            <div className="h-2 bg-green-400 rounded-full w-2/3"></div>
                        </div>
                        <p className="text-gray-300 mt-2">Tiến độ tổng</p>
                    </div>

                    <div className="flex justify-between text-gray-300">
                        <span>Từ vựng</span>
                        <span className="font-semibold text-white">1.2k+</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 text-center">
                        <div className="p-3 bg-bgStart rounded-lg">
                            <p className="text-lg font-bold">7</p>
                            <p className="text-gray-400 text-sm">Chuỗi ngày</p>
                        </div>
                        <div className="p-3 bg-bgStart rounded-lg">
                            <p className="text-lg font-bold">36</p>
                            <p className="text-gray-400 text-sm">Bài đã học</p>
                        </div>
                        <div className="p-3 bg-bgStart rounded-lg">
                            <p className="text-lg font-bold">82/100</p>
                            <p className="text-gray-400 text-sm">Điểm phát âm</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
