"use client";

import { useState, useEffect, useRef } from "react";
import { Send, RefreshCw, Sparkles, Volume2, Copy, Check } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

interface RolePlayChatProps {
  topic: string;
  onRestart: () => void;
  user: { id: string };
}

export default function RolePlayChat({ topic, onRestart, user }: RolePlayChatProps) {
  const supabase = createBrowserSupabaseClient();

  const [messages, setMessages] = useState<{ role: string; text: string; timestamp?: string }[]>([
    {
      role: "AI",
      text: `🎬 テーマ: ${topic}\n\nChủ đề: ${topic}. Hãy nhập vai và bắt đầu hội thoại nhé!`,
      timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const aiResponses = [
    "こんにちは！どう始めたいですか？\n\nXin chào! Bạn muốn bắt đầu thế nào?",
    "自然に話してみてください。\n\nHãy thử nhập vai tự nhiên nhé.",
    "この状況ではどうしますか？\n\nTình huống này bạn sẽ xử lý ra sao?",
    "いいですね！続けましょう。\n\nTốt lắm! Hãy tiếp tục!",
    "もっと詳しく教えてください。\n\nHãy cho tôi biết chi tiết hơn nhé.",
    "その表現は素晴らしいです！\n\nCách diễn đạt đó tuyệt vời!",
  ];

  // 🧠 Load hội thoại cũ từ Supabase
  useEffect(() => {
    const loadChat = async () => {
      const { data, error } = await supabase
        .from("chats")
        .select("messages")
        .eq("user_id", user.id)
        .eq("topic", topic)
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (data?.messages) setMessages(data.messages);
    };
    if (user?.id) loadChat();
  }, [user, topic]);

  // 💾 Lưu hội thoại mỗi khi thay đổi
  useEffect(() => {
    if (!user?.id || messages.length === 0) return;
    const saveChat = async () => {
      await supabase.from("chats").upsert({
        user_id: user.id,
        topic,
        messages,
        updated_at: new Date().toISOString(),
      });
    };
    saveChat();
  }, [messages, user, topic]);

  const handleSend = () => {
    if (!input.trim()) return;
    const now = new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

    const newMsg = { role: "Bạn", text: input, timestamp: now };
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    // Mô phỏng phản hồi AI
    setTimeout(() => {
      const aiReply = {
        role: "AI",
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        timestamp: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 1200 + Math.random() * 800);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="relative bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-8 rounded-3xl border border-purple-500/30 shadow-2xl space-y-6 backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-3xl pointer-events-none"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-purple-500/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl">
              <Sparkles size={24} className="text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                🎬 {topic}
              </h2>
              <p className="text-sm text-gray-400 mt-0.5">Role-play tương tác với AI</p>
            </div>
          </div>
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-red-600/30 to-rose-600/30 hover:from-red-600/50 hover:to-rose-600/50 rounded-xl text-sm font-medium text-white border border-red-500/30 hover:border-red-500/50 transition-all duration-300 hover:scale-105"
          >
            <RefreshCw size={16} /> Chọn chủ đề khác
          </button>
        </div>

        {/* Chat box */}
        <div className="relative h-[450px] overflow-y-auto rounded-2xl bg-[#0d1238]/60 border border-purple-500/20 p-6 space-y-4 scrollbar-thin scrollbar-thumb-purple-500/30 scrollbar-track-transparent">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "Bạn" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div
                className={`group relative max-w-[75%] ${
                  msg.role === "Bạn"
                    ? "bg-gradient-to-br from-blue-600/40 to-cyan-600/40 border-blue-500/30"
                    : "bg-gradient-to-br from-purple-600/40 to-pink-600/40 border-purple-500/30"
                } border rounded-2xl px-5 py-3.5 shadow-lg hover:shadow-xl transition-all duration-300`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-semibold ${
                      msg.role === "Bạn" ? "text-cyan-300" : "text-purple-300"
                    }`}
                  >
                    {msg.role === "AI" ? "🤖 AI Sensei" : "👤 " + msg.role}
                  </span>
                  <span className="text-xs text-gray-400">{msg.timestamp}</span>
                </div>

                <div className="text-white leading-relaxed whitespace-pre-wrap break-words">
                  {msg.text}
                </div>

                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => copyToClipboard(msg.text, i)}
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors duration-200"
                    title="Copy"
                  >
                    {copiedIndex === i ? (
                      <Check size={14} className="text-green-400" />
                    ) : (
                      <Copy size={14} className="text-gray-400" />
                    )}
                  </button>
                  <button
                    className="p-1.5 hover:bg-white/10 rounded-lg transition-colors duration-200"
                    title="Phát âm"
                  >
                    <Volume2 size={14} className="text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2 duration-300">
              <div className="bg-gradient-to-br from-purple-600/40 to-pink-600/40 border border-purple-500/30 rounded-2xl px-5 py-3.5 shadow-lg">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-purple-300">🤖 AI Sensei</span>
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input area */}
        <div className="relative mt-6">
          <div className="flex items-end gap-3">
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`p-4 rounded-xl transition-all duration-300 ${
                isRecording
                  ? "bg-red-600 animate-pulse shadow-lg shadow-red-500/50"
                  : "bg-gradient-to-r from-pink-600/30 to-rose-600/30 hover:from-pink-600/50 hover:to-rose-600/50 border border-pink-500/30 hover:border-pink-500/50"
              }`}
              title={isRecording ? "Dừng ghi âm" : "Bắt đầu ghi âm"}
            >
              <Volume2 size={20} className="text-white" />
            </button>

            <div className="flex-1 items-center">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                rows={1}
                className="w-full px-4 py-4 rounded-xl bg-[#1B1E2A] border border-purple-500/20 
                focus:border-purple-500/50 text-white placeholder-gray-500 outline-none 
                transition-all duration-300 leading-tight"
                placeholder={
                  isRecording
                    ? "🎤 Đang ghi âm..."
                    : "Nhập câu tiếng Nhật của bạn... (Enter để gửi, Shift+Enter để xuống dòng)"
                }
                disabled={isRecording}
              />
              <div className="absolute bottom-3 right-3 text-xs text-gray-500">
                {input.length}/500
              </div>
            </div>

            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping || isRecording}
              className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Send size={20} />
            </button>
          </div>

          <div className="flex items-center justify-between mt-3 px-2">
            <p className="text-xs text-gray-500">
              {isRecording
                ? "🎤 Đang ghi âm... Nhấn lại nút mic để dừng"
                : "💡 Tip: Hãy thử sử dụng các mẫu câu tự nhiên trong giao tiếp hàng ngày"}
            </p>
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <div
                  className={`w-2 h-2 rounded-full ${isRecording ? "bg-red-500" : "bg-green-500"} animate-pulse`}
                ></div>
                {isRecording ? "Đang ghi âm" : "AI đang hoạt động"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
