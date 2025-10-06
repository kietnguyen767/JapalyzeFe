"use client";
import { useEffect, useRef, useState } from "react";
import {
  Send,
  PlusCircle,
  Mic,
  Edit,
  Trash2,
  RefreshCw,
  MessageSquare,
  Volume2,
  Copy,
  Check,
  Sparkles,
  TrendingUp,
} from "lucide-react";

type Msg = {
  role: "Bạn" | "AI";
  text?: string;
  translation?: string;
  score?: number;
  tip?: string;
  timestamp?: string;
};

type ChatSession = {
  id: string;
  title: string;
  messages: Msg[];
  createdAt: string;
};

export default function SmartSpeaking() {
  const initialMsg: Msg = {
    role: "AI",
    text: "はじめまして！準備ができたら話しかけてください。",
    translation: "Rất vui được gặp bạn! Khi sẵn sàng hãy bắt đầu nói.",
    timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
  };

  const [sessions, setSessions] = useState<ChatSession[]>([
    { 
      id: "1", 
      title: "Hội thoại 1", 
      messages: [initialMsg],
      createdAt: new Date().toLocaleString('vi-VN', { day: '2-digit', month: '2-digit' })
    },
  ]);
  const [activeId, setActiveId] = useState("1");
  const [input, setInput] = useState("");
  const [editing, setEditing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const aiReplies = [
    {
      text: "自己紹介してもらえますか？",
      translation: "Bạn có thể giới thiệu bản thân không?",
    },
    {
      text: "週末は普段何をしますか？",
      translation: "Cuối tuần bạn thường làm gì?",
    },
    {
      text: "上手ですよ！少しゆっくり話すともっと分かりやすくなります。",
      translation: "Tốt lắm! Hãy nói chậm hơn chút để dễ hiểu hơn.",
    },
    {
      text: "発音が良くなっていますね。続けて練習しましょう！",
      translation: "Phát âm của bạn tiến bộ rồi. Hãy tiếp tục luyện nhé!",
    },
  ];

  const genScoreAndTip = () => {
    const score = Math.floor(Math.random() * 40) + 60;
    const tip =
      score < 70
        ? "もっとはっきり発音しましょう。(Phát âm rõ hơn)"
        : score < 85
        ? "イントネーションに注意しましょう。(Chú ý ngữ điệu)"
        : "素晴らしいです！その調子です。(Xuất sắc)";
    return { score, tip };
  };

  const activeSession = sessions.find((s) => s.id === activeId);

  const handleSend = () => {
    if (!input.trim() || !activeSession) return;

    const now = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    let updatedSessions = [...sessions];

    if (editing) {
      updatedSessions = updatedSessions.map((s) =>
        s.id === activeId
          ? {
              ...s,
              messages: s.messages.map((m, idx) =>
                idx === s.messages.length - 1 && m.role === "Bạn"
                  ? { ...m, text: input, ...genScoreAndTip(), timestamp: now }
                  : m
              ),
            }
          : s
      );
      setEditing(false);
    } else {
      const { score, tip } = genScoreAndTip();
      const userMsg: Msg = { role: "Bạn", text: input, score, tip, timestamp: now };
      const ai = aiReplies[Math.floor(Math.random() * aiReplies.length)];
      const aiMsg: Msg = { 
        role: "AI", 
        text: ai.text, 
        translation: ai.translation,
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
      };

      updatedSessions = updatedSessions.map((s) =>
        s.id === activeId
          ? { ...s, messages: [...s.messages, userMsg, aiMsg] }
          : s
      );
    }

    setSessions(updatedSessions);
    setInput("");
  };

  const handleEdit = () => {
    if (!activeSession) return;
    const lastUserMsg = [...activeSession.messages].reverse().find((m) => m.role === "Bạn");
    if (lastUserMsg?.text) {
      setInput(lastUserMsg.text);
      setEditing(true);
    }
  };

  const handleNewChat = () => {
    const newId = Date.now().toString();
    const sessionCount = sessions.length + 1;
    const newSession: ChatSession = {
      id: newId,
      title: `Hội thoại ${sessionCount}`,
      messages: [{ ...initialMsg, timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) }],
      createdAt: new Date().toLocaleString('vi-VN', { day: '2-digit', month: '2-digit' }),
    };
    setSessions((prev) => [...prev, newSession]);
    setActiveId(newId);
  };

  const handleClearChat = () => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeId ? { 
          ...s, 
          messages: [{ 
            ...initialMsg, 
            timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) 
          }] 
        } : s
      )
    );
  };

  const handleDeleteSession = (id: string) => {
    if (sessions.length === 1) return;
    const filtered = sessions.filter((s) => s.id !== id);
    setSessions(filtered);
    if (activeId === id) {
      setActiveId(filtered[0].id);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [sessions, activeId]);

  return (
    <div className="flex max-w-7xl mx-auto h-[700px] bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] border border-purple-500/30 rounded-3xl shadow-2xl overflow-hidden">
      
      {/* Sidebar */}
      <div className="w-72 p-5 border-r border-purple-500/20 space-y-4 bg-[#0d1238]/60 overflow-y-auto">
        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600/40 to-cyan-600/40 rounded-xl hover:from-blue-600/60 hover:to-cyan-600/60 border border-blue-500/30 transition-all duration-300 hover:scale-105 font-medium"
        >
          <PlusCircle size={18} /> Hội thoại mới
        </button>

        <div className="space-y-2 max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/30">
          {sessions.map((s) => (
            <div
              key={s.id}
              className={`group relative p-3 rounded-xl transition-all duration-300 ${
                s.id === activeId
                  ? "bg-gradient-to-r from-purple-600/40 to-pink-600/40 border border-purple-500/50"
                  : "hover:bg-purple-600/20 border border-transparent"
              }`}
            >
              <button
                onClick={() => setActiveId(s.id)}
                className="w-full text-left"
              >
                <div className="flex items-center gap-2 mb-1">
                  <MessageSquare size={16} className="text-purple-400" />
                  <span className="font-medium text-white truncate">{s.title}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{s.createdAt}</span>
                  <span className="text-xs text-gray-500">{s.messages.length} tin nhắn</span>
                </div>
              </button>
              
              {sessions.length > 1 && (
                <button
                  onClick={() => handleDeleteSession(s.id)}
                  className="absolute top-2 right-2 p-1.5 bg-red-600/30 hover:bg-red-600/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  title="Xóa hội thoại"
                >
                  <Trash2 size={14} className="text-red-400" />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-purple-500/20">
          <div className="bg-purple-600/20 rounded-xl p-3 border border-purple-500/30">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-sm font-semibold text-white">Thống kê</span>
            </div>
            <div className="space-y-1 text-xs text-gray-300">
              <div className="flex justify-between">
                <span>Tổng hội thoại:</span>
                <span className="font-semibold">{sessions.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Tin nhắn hôm nay:</span>
                <span className="font-semibold">{activeSession?.messages.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col p-6 space-y-4">
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-purple-500/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
              <Volume2 size={24} className="text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{activeSession?.title}</h2>
              <p className="text-sm text-gray-400">Luyện phát âm và giao tiếp</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 hover:from-blue-600/50 hover:to-cyan-600/50 rounded-xl text-sm font-medium border border-blue-500/30 transition-all duration-300"
            >
              <Edit size={14} /> Sửa
            </button>
            <button
              onClick={handleClearChat}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600/30 to-rose-600/30 hover:from-red-600/50 hover:to-rose-600/50 rounded-xl text-sm font-medium border border-red-500/30 transition-all duration-300"
            >
              <Trash2 size={14} /> Xóa hết
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 rounded-2xl bg-[#0d1238]/60 border border-purple-500/20 scrollbar-thin scrollbar-thumb-purple-500/30">
          {activeSession?.messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "Bạn" ? "justify-end" : "justify-start"} animate-in fade-in slide-in-from-bottom-2 duration-300`}
            >
              <div
                className={`group relative max-w-[70%] ${
                  msg.role === "Bạn"
                    ? "bg-gradient-to-br from-blue-600/40 to-cyan-600/40 border-blue-500/30"
                    : "bg-gradient-to-br from-purple-600/40 to-pink-600/40 border-purple-500/30"
                } border rounded-2xl px-5 py-3.5 shadow-lg`}
              >
                {/* Message Header */}
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-xs font-semibold ${
                    msg.role === "Bạn" ? "text-cyan-300" : "text-purple-300"
                  }`}>
                    {msg.role === "AI" ? "🤖 AI Sensei" : "👤 " + msg.role}
                  </span>
                  <span className="text-xs text-gray-400">{msg.timestamp}</span>
                </div>

                {/* Message Content */}
                {msg.text && (
                  <div className="text-white leading-relaxed mb-2">
                    {msg.text}
                  </div>
                )}

                {msg.translation && (
                  <div className="mt-2 px-3 py-2 bg-white/10 rounded-lg border border-white/20">
                    <p className="text-sm text-gray-200 italic">{msg.translation}</p>
                  </div>
                )}

                {msg.score && (
                  <div className="mt-3 p-3 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg border border-green-500/30">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <TrendingUp size={16} className="text-green-400" />
                        <span className="text-sm font-semibold text-green-300">Đánh giá phát âm</span>
                      </div>
                      <span className="text-lg font-bold text-green-300">{msg.score}/100</span>
                    </div>
                    <p className="text-xs text-gray-300">{msg.tip}</p>
                  </div>
                )}

                {/* Message Actions */}
                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => copyToClipboard(msg.text || "", i)}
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
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="relative">
          <div className="flex items-center gap-3 p-3 rounded-xl border border-purple-500/20 bg-[#1B1E2A] focus-within:border-purple-500/50 transition-all duration-300">
            {/* Mic Button */}
            <button
              onClick={() => setIsRecording(!isRecording)}
              className={`p-2.5 rounded-lg transition-all duration-300 ${
                isRecording
                  ? "bg-red-600 animate-pulse"
                  : "bg-gradient-to-r from-purple-600/30 to-pink-600/30 hover:from-purple-600/50 hover:to-pink-600/50"
              }`}
              title="Ghi âm"
            >
              <Mic size={18} className="text-white" />
            </button>

            {/* Input */}
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 bg-transparent px-3 py-2 outline-none text-white placeholder-gray-500"
              placeholder={editing ? "Đang chỉnh sửa tin nhắn..." : "Nhập hoặc nói tiếng Nhật..."}
            />

            {/* Send Button */}
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="p-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              <Send size={18} className="text-white" />
            </button>
          </div>

          {/* Helper Text */}
          <div className="flex items-center justify-between mt-2 px-2">
            <p className="text-xs text-gray-500">
              {editing ? "✏️ Nhấn Enter để lưu chỉnh sửa" : "💡 Nhấn Enter để gửi tin nhắn"}
            </p>
            <span className="text-xs text-gray-500">{input.length}/500</span>
          </div>
        </div>
      </div>
    </div>
  );
}