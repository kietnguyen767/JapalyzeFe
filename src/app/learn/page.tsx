import LessonCard from "@/components/LessonCard";

const lessons = [
  {
    id: "lesson-1",
    title: "Chào hỏi cơ bản",
    level: "N5",
    description:
      "Học cách chào hỏi, giới thiệu bản thân bằng tiếng Nhật. Ví dụ: こんにちは (Xin chào), おはようございます (Chào buổi sáng), こんばんは (Chào buổi tối).",
  },
  {
    id: "lesson-2",
    title: "Ngữ pháp です／ます",
    level: "N5",
    description:
      "Làm quen với mẫu câu lịch sự trong hội thoại. Ví dụ: 私は学生です (Tôi là học sinh), お願いします (Xin vui lòng), ありがとうございます (Cảm ơn nhiều).",
  },
  {
    id: "lesson-3",
    title: "Đếm số & thời gian",
    level: "N5",
    description:
      "Nắm vững cách đếm số, nói giờ, ngày tháng. Ví dụ: 一 (1), 二 (2), 三 (3), 今何時ですか？ (Bây giờ là mấy giờ?).",
  },
  {
    id: "lesson-4",
    title: "Câu chào hỏi nâng cao",
    level: "N5",
    description:
      "Học thêm các mẫu câu chào hỏi trong nhiều tình huống khác nhau. Ví dụ: お疲れ様です (Bạn đã vất vả rồi), いってらっしゃい (Đi nhé), お帰りなさい (Chào mừng về nhà).",
  },
  {
    id: "lesson-5",
    title: "Từ vựng giao tiếp cơ bản",
    level: "N5",
    description:
      "Làm quen với những từ vựng thường dùng trong giao tiếp hằng ngày. Ví dụ: はい (Vâng), いいえ (Không), すみません (Xin lỗi/Cho tôi hỏi), どうぞ (Xin mời).",
  },
  {
    id: "lesson-6",
    title: "Từ vựng về giao thông",
    level: "N5",
    description:
      "Học các từ liên quan đến tàu điện, xe buýt, nhà ga và chỉ đường. Ví dụ: 駅 (えき - Ga tàu), 電車 (でんしゃ - Tàu điện), バス (Xe buýt), 道 (みち - Con đường).",
  },
];

export default function LearnPage() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-400 mb-8">
        Danh sách bài học
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.id} {...lesson} />
        ))}
      </div>
    </section>
  );
}