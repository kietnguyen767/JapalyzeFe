"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Languages,
  ArrowRightLeft,
  Volume2,
  Copy,
  Check,
  Sparkles,
  BookOpen,
  Lightbulb,
  History,
  Trash2,
  Mic,
} from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import FeatureNav from "@/components/FeatureNav";

interface TranslationResult {
  id: string;
  original: string;
  translated: string;
  from_lang: "jp" | "vi";
  to_lang: "jp" | "vi";
  grammar?: GrammarPoint[];
  synonyms?: string[];
  variations?: string[];
  created_at: string;
  timestamp?: string;
}

interface GrammarPoint {
  pattern: string;
  explanation: string;
  example: string;
}

export default function TranslatePage() {
  const [inputText, setInputText] = useState("");
  const [fromLang, setFromLang] = useState<"jp" | "vi">("jp");
  const [toLang, setToLang] = useState<"jp" | "vi">("vi");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [history, setHistory] = useState<TranslationResult[]>([]);
  const [copied, setCopied] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 🔹 Load lịch sử dịch từ Supabase
  useEffect(() => {
    const loadHistory = async () => {
      const supabase = createBrowserSupabaseClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return;

      const { data, error } = await supabase
        .from("translations")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false })
        .limit(10);

      if (!error && data) {
        const formatted = data.map((item) => ({
          ...item,
          timestamp: new Date(item.created_at).toLocaleString("vi-VN"),
        }));
        setHistory(formatted);
      }
    };

    loadHistory();
  }, []);

  // 🔹 Đổi chiều dịch
  const handleSwapLanguages = () => {
    setFromLang(toLang);
    setToLang(fromLang);
    setInputText(result?.translated || "");
    setResult(null);
  };

  // 🔹 Dịch & lưu Supabase
  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setIsTranslating(true);

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          fromLang,
          toLang,
        }),
      });

      const data = await res.json();
      if (data.error) throw new Error(data.error);

      setResult(data.result);
      setHistory((prev) => [data.result, ...prev].slice(0, 10));
    } catch (err) {
      console.error(err);
    } finally {
      setIsTranslating(false);
    }
  };

  // 🔹 Copy nội dung
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // 🔹 Xóa lịch sử trong DB
  const clearHistory = async () => {
    const supabase = createBrowserSupabaseClient();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.user) return;

    await supabase.from("translations").delete().eq("user_id", session.user.id);
    setHistory([]);
  };

  // 🔹 Nạp lại bản dịch cũ
  const loadFromHistory = (item: TranslationResult) => {
    setInputText(item.original);
    setFromLang(item.from_lang);
    setToLang(item.to_lang);
    setResult(item);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0E17] via-[#0d1238] to-[#0B0E17] text-white relative">
      

      {/* Background ánh sáng */}
      <div className="absolute opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600 rounded-full filter blur-[120px]" />
        <div className="absolute bottom-40 right-20 w-96 h-96 bg-purple-600 rounded-full filter blur-[120px]" />
        <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-600 rounded-full filter blur-[120px]" />
      </div>
      <FeatureNav /> 
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-gray-700/30 to-gray-600/30 hover:from-gray-700/50 hover:to-gray-600/50 text-white border border-gray-600/30 text-sm font-medium transition-all duration-300 hover:scale-105"
          >
            <ArrowLeft size={16} />
            <span>Quay lại Tính năng</span>
          </Link>
        </div>

        {/* Tiêu đề */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl backdrop-blur-sm border border-indigo-500/30">
              <Languages size={32} className="text-indigo-400" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Dịch & Phân tích thông minh
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Dịch thuật kèm phân tích ngữ pháp, từ đồng nghĩa và biến thể câu
          </p>
        </div>

        {/* Ô nhập & xuất */}
        <div className="max-w-5xl mx-auto mb-8">
          <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] rounded-3xl border border-indigo-500/30 shadow-2xl overflow-hidden">
            {/* Chọn ngôn ngữ */}
            <div className="flex items-center justify-center gap-4 p-6 border-b border-indigo-500/20">
              <div className="px-5 py-2.5 rounded-xl font-medium bg-gradient-to-r from-indigo-600/40 to-purple-600/40 border border-indigo-500/50">
                {fromLang === "jp" ? "🇯🇵 Tiếng Nhật" : "🇻🇳 Tiếng Việt"}
              </div>
              <button
                onClick={handleSwapLanguages}
                className="p-3 bg-gradient-to-r from-purple-600/40 to-pink-600/40 hover:from-purple-600/60 hover:to-pink-600/60 rounded-xl border border-purple-500/40 transition-all duration-300 hover:rotate-180 hover:scale-110"
              >
                <ArrowRightLeft size={22} />
              </button>
              <div className="px-5 py-2.5 rounded-xl font-medium bg-gradient-to-r from-indigo-600/40 to-purple-600/40 border border-indigo-500/50">
                {toLang === "vi" ? "🇻🇳 Tiếng Việt" : "🇯🇵 Tiếng Nhật"}
              </div>
            </div>

            {/* Grid input/output */}
            <div className="grid md:grid-cols-2 divide-x divide-indigo-500/20">
              {/* Input */}
              <div className="p-6 bg-[#0d1238]/40">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-indigo-400">Văn bản gốc</span>
                  <button className="p-2 bg-gradient-to-r from-pink-600/30 to-rose-600/30 hover:from-pink-600/50 hover:to-rose-600/50 rounded-lg border border-pink-500/30 transition-all">
                    <Mic size={18} />
                  </button>
                </div>
                <textarea
                  ref={textareaRef}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={fromLang === "jp" ? "日本語を入力してください..." : "Nhập tiếng Việt..."}
                  className="w-full h-64 bg-transparent text-white text-lg resize-none outline-none placeholder-gray-500 leading-relaxed"
                />
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-indigo-500/20">
                  <span className="text-xs text-gray-500">{inputText.length}/500</span>
                  <button className="p-2 bg-gradient-to-r from-gray-600/30 to-gray-700/30 rounded-lg border border-gray-500/30 transition-all">
                    <Volume2 size={18} />
                  </button>
                </div>
              </div>

              {/* Output */}
              <div className="p-6 bg-[#0d1238]/60">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-purple-400">Bản dịch</span>
                  {result && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => copyToClipboard(result.translated)}
                        className="p-2 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 rounded-lg border border-blue-500/30 transition-all"
                      >
                        {copied ? (
                          <Check size={18} className="text-green-400" />
                        ) : (
                          <Copy size={18} />
                        )}
                      </button>
                      <button className="p-2 bg-gradient-to-r from-purple-600/30 to-pink-600/30 rounded-lg border border-purple-500/30 transition-all">
                        <Volume2 size={18} />
                      </button>
                    </div>
                  )}
                </div>
                <div className="h-64 overflow-y-auto">
                  {result ? (
                    <p className="text-white text-lg leading-relaxed">{result.translated}</p>
                  ) : (
                    <p className="text-gray-500 text-lg italic">Kết quả dịch sẽ hiển thị ở đây...</p>
                  )}
                </div>
              </div>
            </div>

            {/* Nút Dịch */}
            <div className="p-6 border-t border-indigo-500/20 bg-[#0d1238]/40 text-center">
              <button
                onClick={handleTranslate}
                disabled={!inputText.trim() || isTranslating}
                className="px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-xl font-medium text-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg shadow-purple-500/30"
              >
                {isTranslating ? (
                  <span className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Đang dịch...
                  </span>
                ) : (
                  <span className="flex items-center gap-2 justify-center">
                    <Languages size={20} />
                    Dịch ngay
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Phân tích & lịch sử */}
        <div className="max-w-5xl mx-auto space-y-6">
          {result?.grammar && (
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] rounded-3xl border border-purple-500/30 shadow-2xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                  <BookOpen size={24} className="text-purple-400" />
                </div>
                <h2 className="text-2xl font-bold">Phân tích ngữ pháp</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {result.grammar.map((point, idx) => (
                  <div key={idx} className="bg-[#0d1238]/60 rounded-xl p-5 border border-purple-500/20">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1.5 bg-gradient-to-r from-purple-600/40 to-pink-600/40 rounded-lg text-sm font-bold border border-purple-500/30">
                        {point.pattern}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-3 text-sm leading-relaxed">{point.explanation}</p>
                    <div className="bg-indigo-600/20 rounded-lg p-3 border border-indigo-500/30">
                      <p className="text-sm text-gray-300">
                        <span className="text-indigo-400 font-medium">Ví dụ:</span> {point.example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {result && (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Synonyms */}
              <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] rounded-3xl border border-blue-500/30 shadow-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
                    <Sparkles size={22} className="text-blue-400" />
                  </div>
                  <h3 className="text-xl font-bold">Từ đồng nghĩa</h3>
                </div>
                <div className="space-y-3">
                  {result.synonyms?.map((syn, idx) => (
                    <div key={idx} className="bg-[#0d1238]/60 rounded-xl p-4 border border-blue-500/20">
                      <p className="text-sm text-gray-300 leading-relaxed">{syn}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Variations */}
              <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] rounded-3xl border border-pink-500/30 shadow-2xl p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-lg">
                    <Lightbulb size={22} className="text-pink-400" />
                  </div>
                  <h3 className="text-xl font-bold">Biến thể câu</h3>
                </div>
                <div className="space-y-3">
                  {result.variations?.map((variation, idx) => (
                    <div key={idx} className="bg-[#0d1238]/60 rounded-xl p-4 border border-pink-500/20">
                      <p className="text-sm text-gray-300 leading-relaxed">{variation}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* History */}
          {history.length > 0 && (
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] rounded-3xl border border-gray-500/30 shadow-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-gray-500/20 to-slate-500/20 rounded-lg">
                    <History size={24} className="text-gray-400" />
                  </div>
                  <h2 className="text-2xl font-bold">Lịch sử dịch thuật</h2>
                </div>
                <button
                  onClick={clearHistory}
                  className="px-4 py-2 bg-red-600/30 hover:bg-red-600/50 rounded-xl border border-red-500/30 transition-all flex items-center gap-2 text-sm"
                >
                  <Trash2 size={16} />
                  Xóa tất cả
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {history.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => loadFromHistory(item)}
                    className="text-left bg-[#0d1238]/60 rounded-xl p-4 border border-gray-500/20 hover:border-indigo-500/40 transition-all group"
                  >
                    <p className="text-sm text-indigo-400 mb-2">
                      {item.from_lang === "jp" ? "🇯🇵 → 🇻🇳" : "🇻🇳 → 🇯🇵"}
                    </p>
                    <p className="text-white font-medium line-clamp-1">{item.original}</p>
                    <p className="text-gray-400 text-sm line-clamp-1">{item.translated}</p>
                    <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                      <span>{item.timestamp}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
