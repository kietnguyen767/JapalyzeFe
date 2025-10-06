"use client";

import { useEffect, useState } from "react";
import {
  PlusCircle,
  Edit,
  Trash2,
  ArrowLeft,
  BookOpen,
  Sparkles,
  TrendingUp,
  Target,
  Filter,
  Wand2,
  FileText,
  Upload,
} from "lucide-react";
import Link from "next/link";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import FeatureNav from "@/components/FeatureNav";

interface Flashcard {
  id: string;
  front: string;
  back: string;
  note?: string;
  source?: string;
}

type TabType = "manual" | "ai" | "document";

export default function FlashcardsPage() {
  const supabase = createBrowserSupabaseClient();

  const [activeTab, setActiveTab] = useState<TabType>("manual");
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(true);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());

  const [showForm, setShowForm] = useState(false);
  const [newFront, setNewFront] = useState("");
  const [newBack, setNewBack] = useState("");
  const [newNote, setNewNote] = useState("");

  const [aiTopic, setAiTopic] = useState("");
  const [aiCount, setAiCount] = useState(5);
  const [aiGenerating, setAiGenerating] = useState(false);

  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [documentProcessing, setDocumentProcessing] = useState(false);

  useEffect(() => {
    async function fetchCards() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from("flashcards")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!error && data) setCards(data);
      setLoading(false);
    }
    fetchCards();
  }, []);

  const filteredCards = cards.filter((card) => {
    if (activeTab === "manual") return !card.source || card.source === "manual";
    return card.source === activeTab;
  });

  const addCard = async () => {
    if (!newFront.trim() || !newBack.trim()) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Bạn cần đăng nhập!");

    const { data, error } = await supabase
      .from("flashcards")
      .insert({
        user_id: user.id,
        front: newFront,
        back: newBack,
        note: newNote,
        source: "manual",
      })
      .select()
      .single();

    if (!error && data) {
      setCards([data, ...cards]);
      setNewFront("");
      setNewBack("");
      setNewNote("");
      setShowForm(false);
    }
  };

  const generateAICards = async () => {
    if (!aiTopic.trim()) return alert("Vui lòng nhập chủ đề!");
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Bạn cần đăng nhập!");

    setAiGenerating(true);

    try {
      const mockAICards = Array.from({ length: aiCount }, (_, i) => ({
        front: `${aiTopic} - Câu hỏi ${i + 1}`,
        back: `Câu trả lời về ${aiTopic} số ${i + 1}`,
        note: `Được tạo bởi AI từ chủ đề: ${aiTopic}`,
        source: "ai" as const,
      }));

      const { data, error } = await supabase
        .from("flashcards")
        .insert(
          mockAICards.map((card) => ({
            user_id: user.id,
            ...card,
          }))
        )
        .select();

      if (!error && data) {
        setCards([...data, ...cards]);
        setAiTopic("");
        alert(`✨ Đã tạo ${data.length} thẻ từ AI!`);
      }
    } catch (error) {
      console.error("AI generation error:", error);
      alert("Có lỗi khi tạo thẻ từ AI!");
    } finally {
      setAiGenerating(false);
    }
  };

  const handleDocumentUpload = async () => {
    if (!documentFile) return alert("Vui lòng chọn file!");

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return alert("Bạn cần đăng nhập!");

    setDocumentProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockDocCards = [
        {
          front: "Từ vựng 1 từ tài liệu",
          back: "Nghĩa của từ vựng 1",
          note: `Trích từ: ${documentFile.name}`,
          source: "document" as const,
        },
        {
          front: "Từ vựng 2 từ tài liệu",
          back: "Nghĩa của từ vựng 2",
          note: `Trích từ: ${documentFile.name}`,
          source: "document" as const,
        },
      ];

      const { data, error } = await supabase
        .from("flashcards")
        .insert(
          mockDocCards.map((card) => ({
            user_id: user.id,
            ...card,
          }))
        )
        .select();

      if (!error && data) {
        setCards([...data, ...cards]);
        setDocumentFile(null);
        alert(`📄 Đã tạo ${data.length} thẻ từ tài liệu!`);
      }
    } catch (error) {
      console.error("Document processing error:", error);
      alert("Có lỗi khi xử lý tài liệu!");
    } finally {
      setDocumentProcessing(false);
    }
  };

  const deleteCard = async (id: string) => {
    const { error } = await supabase.from("flashcards").delete().eq("id", id);
    if (!error) setCards(cards.filter((c) => c.id !== id));
  };

  const toggleFlip = (id: string) => {
    const newFlipped = new Set(flippedCards);
    newFlipped.has(id) ? newFlipped.delete(id) : newFlipped.add(id);
    setFlippedCards(newFlipped);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0B0E17] via-[#0d1238] to-[#0B0E17] text-white relative">
      <FeatureNav />

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-8 relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl backdrop-blur-sm border border-purple-500/30">
                <BookOpen size={28} className="text-purple-400" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Thẻ ghi nhớ
              </h1>
            </div>
            <p className="text-gray-300 text-lg ml-12">
              Tạo thẻ thủ công, AI tự động, hoặc từ tài liệu học tập.
            </p>
          </div>
          <Link
            href="/features"
            className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-gray-700/50 to-gray-600/50 hover:from-gray-600/70 hover:to-gray-500/70 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 border border-gray-600/30"
          >
            <ArrowLeft size={18} /> Quay lại Tính năng
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                <TrendingUp size={24} className="text-purple-400" />
              </div>
              <span className="text-3xl font-bold text-purple-400">{cards.length}</span>
            </div>
            <h3 className="text-lg font-semibold mb-1">Tổng số thẻ</h3>
            <p className="text-gray-400 text-sm">Tất cả thẻ đã tạo</p>
          </div>

          <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg">
                <Wand2 size={24} className="text-blue-400" />
              </div>
              <span className="text-3xl font-bold text-blue-400">
                {cards.filter((c) => c.source === "ai").length}
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-1">Thẻ từ AI</h3>
            <p className="text-gray-400 text-sm">Tạo tự động</p>
          </div>

          <div className="group bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-pink-500/20">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-lg">
                <FileText size={24} className="text-pink-400" />
              </div>
              <span className="text-3xl font-bold text-pink-400">
                {cards.filter((c) => c.source === "document").length}
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-1">Từ tài liệu</h3>
            <p className="text-gray-400 text-sm">Upload & extract</p>
          </div>
        </div>

        <div className="flex gap-3 bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-2 rounded-2xl border border-purple-500/20">
          <button
            onClick={() => setActiveTab("manual")}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === "manual"
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/50"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <PlusCircle size={20} />
            Thủ công
          </button>
          <button
            onClick={() => setActiveTab("ai")}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === "ai"
                ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/50"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <Wand2 size={20} />
            AI tự động
          </button>
          <button
            onClick={() => setActiveTab("document")}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeTab === "document"
                ? "bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-500/50"
                : "text-gray-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <FileText size={20} />
            Tài liệu
          </button>
        </div>

        {activeTab === "manual" && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-purple-500/20">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <PlusCircle size={20} className="text-purple-400" />
                  <h3 className="text-lg font-semibold">Tạo thẻ thủ công</h3>
                </div>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="px-4 py-2 bg-purple-600/30 hover:bg-purple-600/50 rounded-lg text-sm font-medium transition-all duration-300 border border-purple-500/30"
                >
                  {showForm ? "Ẩn" : "Hiện"} form
                </button>
              </div>

              {showForm && (
                <div className="space-y-4 pt-4 border-t border-purple-500/20">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Mặt trước (Tiếng Nhật)
                    </label>
                    <input
                      type="text"
                      placeholder="例: 日本語を勉強しています"
                      value={newFront}
                      onChange={(e) => setNewFront(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#1B1E2A] border border-purple-500/20 focus:border-purple-500/50 text-white placeholder-gray-500 outline-none transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Mặt sau (Nghĩa tiếng Việt)
                    </label>
                    <input
                      type="text"
                      placeholder="Mình đang học tiếng Nhật"
                      value={newBack}
                      onChange={(e) => setNewBack(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#1B1E2A] border border-purple-500/20 focus:border-purple-500/50 text-white placeholder-gray-500 outline-none transition-all duration-300"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Ghi chú (Tùy chọn)
                    </label>
                    <input
                      type="text"
                      placeholder="Thì hiện tại tiếp diễn"
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="w-full p-3 rounded-xl bg-[#1B1E2A] border border-purple-500/20 focus:border-purple-500/50 text-white placeholder-gray-500 outline-none transition-all duration-300"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => setShowForm(false)}
                      className="px-5 py-2.5 bg-gray-700/50 hover:bg-gray-600/70 rounded-xl font-medium transition-all duration-300 border border-gray-600/30"
                    >
                      Hủy
                    </button>
                    <button
                      onClick={addCard}
                      className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-xl text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50"
                    >
                      Lưu thẻ
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "ai" && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-blue-500/20">
              <div className="flex items-center gap-2 mb-4">
                <Wand2 size={20} className="text-blue-400" />
                <h3 className="text-lg font-semibold">Tạo thẻ bằng AI</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Chủ đề học tập
                  </label>
                  <input
                    type="text"
                    placeholder="VD: Ngữ pháp N5, Từ vựng về gia đình, Kanji cơ bản..."
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    className="w-full p-3 rounded-xl bg-[#1B1E2A] border border-blue-500/20 focus:border-blue-500/50 text-white placeholder-gray-500 outline-none transition-all duration-300"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Số lượng thẻ: {aiCount}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="20"
                    value={aiCount}
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="w-full h-2 bg-blue-900/30 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>1 thẻ</span>
                    <span>20 thẻ</span>
                  </div>
                </div>

                <button
                  onClick={generateAICards}
                  disabled={aiGenerating}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-xl text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {aiGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Đang tạo...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Tạo {aiCount} thẻ bằng AI
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 p-4 bg-blue-600/10 rounded-xl border border-blue-500/20">
                <p className="text-sm text-blue-300">
                  💡 <strong>Mẹo:</strong> AI sẽ tạo thẻ dựa trên chủ đề bạn nhập. Càng cụ thể càng tốt!
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "document" && (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-pink-500/20">
              <div className="flex items-center gap-2 mb-4">
                <FileText size={20} className="text-pink-400" />
                <h3 className="text-lg font-semibold">Tạo thẻ từ tài liệu</h3>
              </div>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-pink-500/30 rounded-xl p-8 text-center hover:border-pink-500/50 transition-all duration-300">
                  <input
                    type="file"
                    id="document-upload"
                    accept=".pdf,.txt,.docx"
                    onChange={(e) => setDocumentFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                  <label
                    htmlFor="document-upload"
                    className="cursor-pointer flex flex-col items-center gap-3"
                  >
                    <div className="p-4 bg-pink-600/20 rounded-2xl">
                      <Upload size={32} className="text-pink-400" />
                    </div>
                    <div>
                      <p className="text-lg font-medium mb-1">
                        {documentFile ? documentFile.name : "Chọn file để upload"}
                      </p>
                      <p className="text-sm text-gray-400">
                        Hỗ trợ: PDF, TXT, DOCX (tối đa 10MB)
                      </p>
                    </div>
                  </label>
                </div>

                <button
                  onClick={handleDocumentUpload}
                  disabled={!documentFile || documentProcessing}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-500 hover:to-rose-500 rounded-xl text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {documentProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Đang xử lý...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Tạo thẻ từ tài liệu
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 p-4 bg-pink-600/10 rounded-xl border border-pink-500/20">
                <p className="text-sm text-pink-300">
                  📄 <strong>Cách hoạt động:</strong> Upload tài liệu → AI phân tích → Tự động tạo thẻ từ nội dung quan trọng
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Filter size={20} className="text-purple-400" />
              {activeTab === "manual" && "Thẻ thủ công"}
              {activeTab === "ai" && "Thẻ từ AI"}
              {activeTab === "document" && "Thẻ từ tài liệu"}
            </h2>
            <span className="px-3 py-1 bg-purple-600/30 rounded-full text-sm border border-purple-500/30">
              {filteredCards.length} thẻ
            </span>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-400 text-lg">Đang tải thẻ...</p>
              </div>
            </div>
          ) : filteredCards.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="p-4 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl mb-4">
                {activeTab === "manual" && <PlusCircle size={48} className="text-purple-400" />}
                {activeTab === "ai" && <Wand2 size={48} className="text-blue-400" />}
                {activeTab === "document" && <FileText size={48} className="text-pink-400" />}
              </div>
              <p className="text-gray-400 text-lg mb-2">Chưa có thẻ nào</p>
              <p className="text-gray-500 text-sm">
                {activeTab === "manual" && "Tạo thẻ thủ công để bắt đầu!"}
                {activeTab === "ai" && "Dùng AI để tạo thẻ tự động!"}
                {activeTab === "document" && "Upload tài liệu để tạo thẻ!"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCards.map((card) => (
                <div key={card.id} className="relative h-[220px]" style={{ perspective: "1500px" }}>
                  <div
                    className="relative w-full h-full transition-transform duration-500 cursor-pointer"
                    style={{
                      transformStyle: "preserve-3d",
                      transform: flippedCards.has(card.id) ? "rotateY(180deg)" : "rotateY(0deg)",
                    }}
                    onClick={() => toggleFlip(card.id)}
                  >
                    <div
                      className="absolute inset-0 bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 flex flex-col justify-between"
                      style={{ backfaceVisibility: "hidden" }}
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-purple-400" />
                            <span className="text-sm text-purple-400 font-medium">Mặt trước</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              className="p-1.5 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 hover:from-blue-600/50 hover:to-cyan-600/50 rounded-lg border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 hover:scale-110"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Edit size={14} className="text-blue-400" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm("Bạn có chắc muốn xóa thẻ này?")) {
                                  deleteCard(card.id);
                                }
                              }}
                              className="p-1.5 bg-gradient-to-r from-red-600/30 to-rose-600/30 hover:from-red-600/50 hover:to-rose-600/50 rounded-lg border border-red-500/30 hover:border-red-500/50 transition-all duration-300 hover:scale-110"
                            >
                              <Trash2 size={14} className="text-red-400" />
                            </button>
                          </div>
                        </div>

                        <p className="text-2xl font-bold text-white mb-4 leading-relaxed line-clamp-3">
                          {card.front}
                        </p>
                        {card.note && (
                          <div className="mt-2 px-3 py-2 bg-purple-600/20 rounded-xl border border-purple-500/30">
                            <p className="text-gray-300 text-sm">💡 {card.note}</p>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <p className="text-sm text-gray-500 font-medium">
                          Nhấn để xem nghĩa →
                        </p>
                        {card.source && (
                          <span className="px-2 py-1 bg-purple-600/20 rounded text-xs text-purple-300 border border-purple-500/30">
                            {card.source === "ai" && "🤖 AI"}
                            {card.source === "document" && "📄 Docs"}
                            {card.source === "manual" && "✍️ Manual"}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className="absolute inset-0 bg-gradient-to-br from-[#1a1f3a] to-[#0f1229] p-6 rounded-2xl border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/20 flex flex-col justify-between"
                      style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full bg-pink-400" />
                            <span className="text-sm text-pink-400 font-medium">Mặt sau</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              className="p-1.5 bg-gradient-to-r from-blue-600/30 to-cyan-600/30 hover:from-blue-600/50 hover:to-cyan-600/50 rounded-lg border border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 hover:scale-110"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Edit size={14} className="text-blue-400" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                if (confirm("Bạn có chắc muốn xóa thẻ này?")) {
                                  deleteCard(card.id);
                                }
                              }}
                              className="p-1.5 bg-gradient-to-r from-red-600/30 to-rose-600/30 hover:from-red-600/50 hover:to-rose-600/50 rounded-lg border border-red-500/30 hover:border-red-500/50 transition-all duration-300 hover:scale-110"
                            >
                              <Trash2 size={14} className="text-red-400" />
                            </button>
                          </div>
                        </div>

                        <p className="text-2xl font-bold text-pink-300 mb-4 leading-relaxed line-clamp-3">
                          {card.back}
                        </p>
                      </div>
                      <p className="text-sm text-gray-500 mt-4 text-center font-medium">
                        Nhấn để quay lại ←
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}