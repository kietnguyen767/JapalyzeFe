export default function CommunityPage() {
  const posts = [
    {
      id: 1,
      user: "Minh Nhật",
      content: "Mọi người có mẹo nhớ từ vựng nhanh hơn không?",
    },
    {
      id: 2,
      user: "Lan Anh",
      content: "Mình vừa thi JLPT N4 xong, ai muốn luyện đề cùng?",
    },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        Cộng đồng học tiếng Nhật
      </h2>
      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="p-4 bg-white shadow rounded-lg border hover:shadow-md transition"
          >
            <p className="font-semibold text-indigo-600">{post.user}</p>
            <p className="text-gray-700">{post.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
