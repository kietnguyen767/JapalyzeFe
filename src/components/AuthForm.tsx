"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export default function AuthForm() {
  const supabase = createBrowserSupabaseClient();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams?.get("tab") || "login";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (tab === "register") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        alert("Đăng ký thành công — kiểm tra email để xác nhận nếu cần");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        router.push("/dashboard");
      }
    } catch (err: any) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-6 space-y-6 border border-white/10"
      >
        <h2 className="text-3xl font-bold text-center text-white">
          {tab === "register" ? "Đăng ký" : "Đăng nhập"}
        </h2>

        {/* Input email */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white placeholder-gray-400 border border-white/10 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400 outline-none"
            required
          />
        </div>

        {/* Input password */}
        <div>
          <label className="block text-sm mb-2 text-gray-300">Mật khẩu</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Nhập mật khẩu"
            className="w-full px-4 py-3 rounded-lg bg-white/5 text-white placeholder-gray-400 border border-white/10 focus:border-pink-400 focus:ring-2 focus:ring-pink-400 outline-none"
            required
          />
        </div>

        {/* Hiển thị lỗi */}
        {error && (
          <p className="text-red-400 text-sm text-center font-medium">
            {error}
          </p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-pink-500 to-cyan-500 hover:scale-105 hover:opacity-90 transition disabled:opacity-50"
        >
          {loading
            ? "Đang xử lý..."
            : tab === "register"
            ? "Tạo tài khoản"
            : "Đăng nhập"}
        </button>

        {/* Link chuyển tab */}
        <p className="text-sm text-center text-gray-400">
          {tab === "register" ? (
            <>
              Đã có tài khoản?{" "}
              <a href="/auth?tab=login" className="text-cyan-400 hover:underline">
                Đăng nhập
              </a>
            </>
          ) : (
            <>
              Chưa có tài khoản?{" "}
              <a
                href="/auth?tab=register"
                className="text-pink-400 hover:underline"
              >
                Đăng ký
              </a>
            </>
          )}
        </p>
      </form>
    </div>
  );
}
