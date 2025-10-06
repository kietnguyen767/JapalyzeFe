"use client";

export default function AboutClient() {
  return (
    <div className="min-h-screen bg-bgStart text-white px-6 py-12">
      <div className="max-w-5xl mx-auto space-y-12">

        {/* Giới thiệu App */}
        <section className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Về Ứng dụng Học Tiếng Nhật AI</h1>
          <p className="text-gray-300 max-w-3xl mx-auto">
            Đây là nền tảng học tập thông minh, ứng dụng AI để hỗ trợ người học tiếng Nhật 
            từ cơ bản đến nâng cao. Với các công cụ dịch thuật, phân tích ngữ pháp, flashcards, 
            role-play hội thoại và lộ trình JLPT cá nhân hóa, chúng tôi mong muốn mang đến trải nghiệm 
            học tập hiện đại, hiệu quả và thú vị nhất.
          </p>
        </section>

        {/* Học viên */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">👩‍🎓 Học viên</h2>
          <p className="text-gray-300">
            Học viên của chúng tôi là những bạn trẻ đam mê tiếng Nhật, từ sinh viên, nhân viên 
            văn phòng đến những người chuẩn bị cho các kỳ thi JLPT. 
            Nhiều bạn đã đạt chứng chỉ N3, N2 chỉ sau 6 tháng đồng hành cùng nền tảng này.
          </p>
        </section>

        {/* Giáo viên */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">👨‍🏫 Giáo viên</h2>
          <p className="text-gray-300">
            Đội ngũ giáo viên là những người đã từng sinh sống, học tập và làm việc tại Nhật Bản, 
            với nhiều năm kinh nghiệm giảng dạy tiếng Nhật. Các thầy cô luôn sẵn sàng đồng hành, 
            hỗ trợ và đưa ra lộ trình học phù hợp cho từng học viên.
          </p>
          <p className="mt-2 text-gray-400">
            📞 Hotline hỗ trợ giáo viên: <span className="text-purple-400">1900-123-456</span>
          </p>
        </section>

        {/* Công cụ nổi bật */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">✨ Công cụ nổi bật</h2>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li><strong>Dịch JP → VI + phân tích ngữ pháp:</strong> hiểu rõ từng câu, từng cấu trúc.</li>
            <li><strong>Flashcards thông minh:</strong> ôn tập cách quãng, luyện nhớ từ vựng.</li>
            <li><strong>Role-play hội thoại:</strong> nhập vai tình huống thực tế với AI.</li>
            <li><strong>Luyện phát âm:</strong> chấm điểm, sửa lỗi phát âm theo câu.</li>
            <li><strong>Lộ trình JLPT cá nhân hóa:</strong> theo dõi tiến độ và gợi ý bài học.</li>
          </ul>
        </section>

        {/* Lời chúc */}
        <section className="text-center">
          <p className="text-xl font-medium text-purple-300">
            🌸 日本語の勉強を楽しんでください！<br/>
            (Hãy tận hưởng việc học tiếng Nhật!)
          </p>
        </section>
      </div>
    </div>
  );
}
