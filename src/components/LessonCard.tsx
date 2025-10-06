import Link from "next/link";

interface LessonCardProps {
  id: string;
  title: string;
  level: string;
  description: string;
}

export default function LessonCard({
  id,
  title,
  level,
  description,
}: LessonCardProps) {
  return (
    <Link
      href={`/`}
      className="block p-4 bg-white shadow-md rounded-xl border hover:shadow-lg transition"
    >
      <h3 className="text-xl font-bold text-indigo-700">{title}</h3>
      <p className="text-sm text-gray-500 mb-2">JLPT {level}</p>
      <p className="text-gray-700">{description}</p>
    </Link>
  );
}

