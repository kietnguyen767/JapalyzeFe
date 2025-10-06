import { NextResponse } from "next/server";
import OpenAI from "openai";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { text, fromLang, toLang } = await req.json();

    if (!text?.trim()) {
      return NextResponse.json({ error: "Thiếu nội dung cần dịch" }, { status: 400 });
    }

    // 🔹 Lấy Supabase client & user hiện tại
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
    }

    // 🔹 Gọi OpenAI dịch và phân tích
    const prompt = `
Bạn là một trợ lý dịch thuật chuyên nghiệp giữa tiếng Nhật và tiếng Việt.
Dịch chính xác đoạn văn, đồng thời cung cấp:
1. Phân tích ngữ pháp chính (3 điểm quan trọng nhất)
2. 3 từ/cụm đồng nghĩa gần nghĩa
3. 3 biến thể câu diễn đạt khác nhau
Đầu ra JSON chuẩn theo dạng:

{
  "translated": "...",
  "grammar": [
    {"pattern": "...", "explanation": "...", "example": "..."},
    ...
  ],
  "synonyms": ["...", "...", "..."],
  "variations": ["...", "...", "..."]
}

---
Văn bản gốc (${fromLang === "jp" ? "Nhật" : "Việt"} → ${
      toLang === "jp" ? "Nhật" : "Việt"
    }): 
"${text}"
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.6,
    });

    // 🔹 Parse JSON trả về từ OpenAI
    let parsed;
    try {
      const raw = response.choices[0].message?.content?.trim() || "{}";
      parsed = JSON.parse(raw);
    } catch (err) {
      console.error("❌ Lỗi parse JSON từ OpenAI:", err);
      parsed = {
        translated: "Không thể phân tích phản hồi từ AI.",
        grammar: [],
        synonyms: [],
        variations: [],
      };
    }

    // 🔹 Lưu kết quả vào Supabase
    const { data, error } = await supabase
      .from("translations")
      .insert({
        user_id: user.id,
        original: text,
        translated: parsed.translated,
        from_lang: fromLang,
        to_lang: toLang,
        grammar: parsed.grammar || [],
        synonyms: parsed.synonyms || [],
        variations: parsed.variations || [],
      })
      .select()
      .single();

    if (error) {
      console.error("❌ Lỗi Supabase:", error);
      return NextResponse.json({ error: "Không thể lưu bản dịch" }, { status: 500 });
    }

    return NextResponse.json({ result: data });
  } catch (error) {
    console.error("❌ Lỗi hệ thống:", error);
    return NextResponse.json({ error: "Lỗi hệ thống khi xử lý dịch thuật" }, { status: 500 });
  }
}
