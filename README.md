This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
japalyze/
├── app/                     # Next.js App Router
│   ├── layout.tsx           # Layout chính
│   ├── page.tsx             # Landing page
│   ├── learn/               # Module học tập
│   │   ├── page.tsx         # Dashboard học
│   │   ├── [lessonId]/      # Bài học theo ID
│   │   │   ├── page.tsx     # Chi tiết bài học
│   │   │   └── flashcards/  # Flashcard auto-gen
│   ├── roleplay/            # Hội thoại AI role-play
│   │   └── page.tsx
│   ├── community/           # Cộng đồng học
│   │   └── page.tsx
│   ├── profile/             # Hồ sơ & tiến độ
│   │   └── page.tsx
│   └── api/                 # API routes (Next.js)
│       ├── ai/              # AI xử lý câu/flashcard
│       │   ├── analyze.ts   # Phân tích ngữ pháp/ngữ cảnh
│       │   └── roleplay.ts  # Role-play hội thoại AI
│       ├── auth/            # Xác thực (NextAuth/Supabase)
│       └── flashcards.ts    # CRUD flashcard
│
├── components/              # Component tái sử dụng
│   ├── ui/                  # Nút, card, modal...
│   ├── flashcard.tsx
│   ├── lessonCard.tsx
│   ├── navbar.tsx
│   └── roleplayChat.tsx
│
├── lib/                     # Helper & config
│   ├── ai.ts                # Hàm gọi API OpenAI
│   ├── db.ts                # Kết nối database
│   └── utils.ts             # Hàm tiện ích
│
├── prisma/                  # Schema DB (nếu dùng Prisma)
│   └── schema.prisma
│
├── public/                  # Asset tĩnh (ảnh, icon, JLPT logo)
├── styles/                  # Tailwind hoặc CSS modules
├── .env                     # API keys, DB url
├── package.json
└── README.md
