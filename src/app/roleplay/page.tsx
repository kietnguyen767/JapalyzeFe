"use client";
import { useState, useEffect } from "react";
import RolePlayChat from "@/components/RolePlayChat";
import FeatureNav from "@/components/FeatureNav";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export default function RolePlayPage() {
  const [topic, setTopic] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data.user ?? null);
    };
    loadUser();
  }, []);

  const topics = [
    "Du lịch - チェックイン (Check-in khách sạn)",
    "面接 (Phỏng vấn xin việc)",
    "レストランで注文する (Đặt món trong nhà hàng)",
    "ビジネス交渉 (Thương mại - đàm phán hợp đồng)",
    "ランダム (Ngẫu nhiên)"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0E17] via-[#0d1238] to-[#0B0E17] text-white relative">
      <FeatureNav />
      <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
        🎭 ロールプレイ会話 (Role-Play Hội Thoại)
      </h1>

      {!topic ? (
        <div className="max-w-lg mx-auto space-y-4">
          <h2 className="text-xl text-center text-white">Chọn một chủ đề để bắt đầu</h2>
          <div className="grid grid-cols-1 gap-3">
            {topics.map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className="p-3 rounded-2xl shadow-md bg-[#1B1E2A] hover:bg-purple-600/40 text-white transition"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      ) : (
        // RolePlayChat requires a `user` prop; show a prompt if user is not available.
        user ? (
          <RolePlayChat topic={topic} onRestart={() => setTopic(null)} user={{ id: user.id }} />
        ) : (
          <div className="max-w-lg mx-auto text-center">
            <p className="text-sm text-gray-400 mb-4">Bạn cần đăng nhập để lưu hội thoại và tiếp tục.</p>
            <button
              onClick={() => setTopic(null)}
              className="px-4 py-2 rounded-lg bg-purple-600 text-white"
            >
              Quay lại
            </button>
          </div>
        )
      )}
    </div>
  );
}
