// src/app/pricing/page.tsx

import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import AppShell from "@/components/AppShell";
import { CheckCircle } from "lucide-react";

export default async function PricingPage() {
  // ✅ Kiểm tra session Supabase server-side
  const supabase = await createServerSupabaseClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/dashboard");
  }

  // ✅ Nếu đã đăng nhập → render giao diện pricing
  return (
    <AppShell>
      <div className="min-h-screen bg-bgStart text-white px-6 py-10">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* ===============================
              HEADER
          =============================== */}
          <header className="text-center">
            <h1 className="text-3xl font-bold">Gói dịch vụ linh hoạt</h1>
            <p className="mt-2 text-gray-400">
              Bắt đầu miễn phí. Nâng cấp để mở khóa phân tích nâng cao, role-play
              không giới hạn và flashcard thông minh.
            </p>
            <p className="mt-3 text-sm text-gray-500">
              <span className="bg-gray-700 text-white px-2 py-1 rounded-md">
                Thanh toán theo tháng
              </span>
              <span className="ml-4 text-green-400">-20% theo năm</span>
            </p>
          </header>

          {/* ===============================
              GÓI DỊCH VỤ
          =============================== */}
          <section className="grid md:grid-cols-2 gap-6">
            {/* Gói miễn phí */}
            <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-gray-700">
              <h2 className="text-xl font-semibold">Miễn phí</h2>
              <p className="text-gray-400 text-sm">
                Tìm hiểu và làm quen với JapaLyze
              </p>
              <p className="text-2xl font-bold text-white">0₫</p>

              <ul className="space-y-3">
                {[
                  "Tra từ điển & dịch câu chi tiết hóa",
                  "Học thử flashcard giới hạn: bản từ vựng/ngữ pháp free, tự thêm thẻ; AI sinh từ giới hạn theo lượt",
                  "Kiểm tra lỗi cơ bản: nhận diện đúng/sai, báo lỗi đơn giản",
                  "Role-play đơn giản: giới hạn 3-5 ngữ cảnh cố định (chào hỏi, mua hàng, giới thiệu bản thân)",
                  "Luyện nói cơ bản: hội thoại với AI, giới hạn < 1 phút",
                  "Lộ trình cá nhân hóa JLPT N5-N2: gợi ý bài theo tiến độ & điểm yếu",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="text-purple-400 w-5 h-5 mt-0.5" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>

              <button className="mt-4 w-full px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white">
                Tạo tài khoản miễn phí
              </button>
            </div>

            {/* Gói trả phí */}
            <div className="bg-[#111827] p-6 rounded-2xl space-y-4 border border-purple-500">
              <h2 className="text-xl font-semibold">Trả phí</h2>
              <p className="text-gray-400 text-sm">
                Học sâu với AI thông minh không giới hạn
              </p>
              <p className="text-2xl font-bold text-purple-400">
                199.000₫/tháng
              </p>

              <ul className="space-y-3">
                {[
                  "Phân tích ngữ pháp nâng cao: gợi ý từ đồng nghĩa, biến thể câu, bật từng ứng dụng theo câu đã học",
                  "Flashcard không giới hạn & thông minh: sinh tự động từ câu học, ví dụ biến thể, bài tập nhập lại câu",
                  "Kiểm tra – sửa lỗi chi tiết: phân tích lỗi cụ thể, ví dụ minh họa và hướng dẫn sửa đúng ngữ cảnh",
                  "Role-play mô phỏng nâng cao: ngữ cảnh không giới hạn; chọn chủ đề hoặc AI gợi ý",
                  "Luyện nói thông minh: hội thoại mở, không giới hạn thời gian; có chế độ hỗ trợ chấm điểm phát âm + gợi ý cải thiện",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="text-purple-400 w-5 h-5 mt-0.5" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-3 mt-4">
                <button className="flex-1 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white">
                  Nâng cấp ngay
                </button>
                <button className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
                  Xem chi tiết tính năng
                </button>
              </div>
            </div>
          </section>

          {/* ===============================
              SO SÁNH NHANH
          =============================== */}
          <section className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#111827] p-4 rounded-xl border border-gray-700">
              <h3 className="font-medium mb-2">So sánh nhanh</h3>
              <p className="text-sm text-gray-400">
                SRS & lộ trình JLPT: có cả hai gói, bản trả phí cá nhân hóa sâu hơn
              </p>
              <p className="text-sm text-gray-400 mt-2">
                AI tạo thẻ: miễn phí giới hạn lượt, trả phí không giới hạn
              </p>
            </div>

            <div className="bg-[#111827] p-4 rounded-xl border border-gray-700">
              <h3 className="font-medium mb-2">Quyền lợi nổi bật</h3>
              <p className="text-sm text-gray-400">
                • Phân tích nâng cao, role-play và luyện nói không giới hạn
              </p>
              <p className="text-sm text-gray-400">
                • Bài tập ứng dụng và sửa lỗi chi tiết theo ngữ cảnh
              </p>
            </div>
          </section>

          {/* ===============================
              FAQ
          =============================== */}
          <section className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "Có hoàn tiền nếu không phù hợp?",
                a: "Có hoàn tiền trong 7 ngày đầu cho gói trả phí.",
              },
              {
                q: "Gói miễn phí có hết hạn?",
                a: "Không. Một số tính năng bị giới hạn lượt/ngữ cảnh.",
              },
              {
                q: "Có giảm giá cho sinh viên?",
                a: "Có, ưu đãi -30% với email .edu (nếu có).",
              },
              {
                q: "Có thể đổi giữa tháng/năm?",
                a: "Có thể chuyển bất kỳ lúc nào, phí sẽ được quy đổi theo phần còn lại.",
              },
            ].map((faq, idx) => (
              <div
                key={idx}
                className="bg-[#111827] p-4 rounded-xl border border-gray-700"
              >
                <h4 className="font-semibold text-white mb-1">{faq.q}</h4>
                <p className="text-sm text-gray-400">{faq.a}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </AppShell>
  );
}
