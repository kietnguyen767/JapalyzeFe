"use client";

import { useState } from "react";
import { Star } from "lucide-react";

export default function TestimonialsClient() {
  const [rating, setRating] = useState(0);
  const [filter, setFilter] = useState("all");

  const reviews = [
    { id: 1, name: "Minh Anh", avatar: "/avatar1.jpg", time: "2 ngày trước", plan: "Gói Trả phí", stars: 5, content: "Role-play nâng cao rất tự nhiên, phần sửa lỗi chi tiết giúp mình hiểu sai ở đâu." },
    { id: 2, name: "Hải Đăng", avatar: "/avatar2.jpg", time: "1 tuần trước", plan: "Gói Miễn phí", stars: 4, content: "Flashcard bản free đủ để làm quen. Mình sẽ nâng cấp để có thể thông minh." },
    { id: 3, name: "Thùy Linh", avatar: "/avatar3.jpg", time: "3 tuần trước", plan: "Gói Trả phí", stars: 5, content: "Phân tích ngữ pháp và gợi ý bài tập theo câu mình học cực kỳ hữu ích." },
  ];

  const filteredReviews = filter === "all" ? reviews : reviews.filter((r) => r.stars === Number(filter));

  return (
    <div className="min-h-screen bg-bgStart text-white px-6 py-10">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <header className="text-center">
          <h1 className="text-3xl font-bold">Đánh giá từ cộng đồng</h1>
          <p className="mt-2 text-gray-400">
            Bạn hãy đánh giá cho chúng tôi và xem ý kiến từ những người dùng trước.
          </p>
        </header>

        {/* Bộ lọc */}
        <div className="flex justify-center gap-3">
          {["all", 5, 4, 3].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f.toString())}
              className={`px-4 py-2 rounded-lg text-sm ${
                filter === f.toString()
                  ? "bg-purple-600"
                  : "bg-gray-700 hover:bg-gray-600"
              }`}
            >
              {f === "all" ? "Tất cả" : `${f} sao`}
            </button>
          ))}
        </div>

        {/* Form đánh giá */}
        <section className="bg-[#111827] p-6 rounded-2xl border border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Bạn hãy đánh giá cho chúng tôi</h2>

          {/* Sao */}
          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={28}
                onClick={() => setRating(star)}
                className={`cursor-pointer ${
                  rating >= star ? "text-yellow-400" : "text-gray-500"
                }`}
              />
            ))}
          </div>

          <input
            type="text"
            placeholder="Tiêu đề đánh giá (tùy chọn)"
            className="w-full p-3 rounded-lg bg-[#1f2937] text-sm mb-3 focus:outline-none"
          />

          <textarea
            placeholder="Hãy chia sẻ trải nghiệm học của bạn (bình luận)"
            className="w-full p-3 rounded-lg bg-[#1f2937] text-sm focus:outline-none"
            rows={4}
          />

          <p className="text-xs text-gray-500 mt-2">
            Tối đa 5 sao • Bình luận mang tính xây dựng
          </p>

          <div className="flex justify-end gap-3 mt-4">
            <button className="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600">
              Hủy
            </button>
            <button className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white">
              Gửi đánh giá
            </button>
          </div>
        </section>

        {/* Danh sách đánh giá */}
        <section className="bg-[#111827] p-6 rounded-2xl border border-gray-700">
          <h2 className="text-xl font-semibold mb-4">Đánh giá của người dùng trước</h2>
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <div key={review.id} className="flex items-start gap-4 p-4 rounded-lg bg-[#1f2937]">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium">{review.name}</h3>
                      <p className="text-xs text-gray-400">{review.time} • {review.plan}</p>
                    </div>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={16}
                          className={
                            star <= review.stars ? "text-yellow-400" : "text-gray-500"
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-gray-300">{review.content}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-4">
            Đã hiển thị tất cả đánh giá nổi bật.
          </p>
        </section>
      </div>
    </div>
  );
}
