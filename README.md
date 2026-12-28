# DVocab — Nền tảng Học 4 Ngoại Ngữ (Anh · Trung · Hàn · Đức)

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Danh105602/DVocab)

Ứng dụng Web/App (PWA) học 4 ngoại ngữ với **21.321 từ vựng thực tế đủ 6 mức hạng cho mỗi ngôn ngữ**, 9 chế độ học tương tác, hoạt ảnh cách viết từng nét chữ Hán, Lặp ngắt quãng SRS (SM-2), Phòng thi thử, Nhóm học Realtime SignalR và Chuỗi Streak.

---

## Kho từ vựng đầy đủ 24 mức hạng (21.321 từ)

| Ngôn ngữ | 6 Mức hạng | Số từ | Tính năng ngữ học nổi bật |
| :--- | :--- | :---: | :--- |
| 🇬🇧 **Tiếng Anh** | `A1 · A2 · B1 · B2 · C1 · C2` | **5.347** | Phiên âm IPA, Word Family, Collocations, câu ví dụ (Oxford 5000) |
| 🇨🇳 **Tiếng Trung** | `HSK 1 · HSK 2 · HSK 3 · HSK 4 · HSK 5 · HSK 6` | **5.003** | Giản/Phồn thể, Pinyin, Bộ thủ, Lượng từ & **Hoạt ảnh + Tự vẽ kiểm tra nét chữ Hán** |
| 🇰🇷 **Tiếng Hàn** | `TOPIK 1 · TOPIK 2 · TOPIK 3 · TOPIK 4 · TOPIK 5 · TOPIK 6` | **5.327** | Hangul, Romanization, chữ Hanja, 3 cấp độ kính ngữ, câu ví dụ |
| 🇩🇪 **Tiếng Đức** | `A1 · A2 · B1 · B2 · C1 · C2` | **5.644** | Phân màu giống `der/die/das`, Số nhiều (Plural), 3 thì động từ (Goethe) |

---

## Kiến trúc & Công nghệ
- **Backend**: `.NET 10` (ASP.NET Core Web API, Clean Architecture, EF Core 10, SignalR, JWT Auth, Swagger).
  - Tự động hỗ trợ **SQL Server** (máy local Windows), **PostgreSQL** (`DATABASE_URL` trên Render Cloud / Neon.tech) và **SQLite**.
  - Tích hợp **Azure AI Speech** (Neural TTS + Pronunciation Assessment) & **OpenAI** (AI Writing Tutor), kèm fallback Web Speech API miễn phí 100%.
- **Frontend**: `Next.js 15`, `React 19`, `TypeScript`, `Tailwind CSS v4`, `hanzi-writer`, `@microsoft/signalr`, PWA.

---

## Deploy Miễn phí 100% lên Render (Blueprint 1-Click)

Dự án đã tích hợp sẵn [`render.yaml`](./render.yaml) và [`Backend/Dockerfile`](./Backend/Dockerfile):

1. Nhấn nút **Deploy to Render** ở đầu trang (hoặc vào [dashboard.render.com](https://dashboard.render.com) → **New +** → **Blueprint** → chọn repo `Danh105602/DVocab`).
2. Render tự động khởi tạo đồng thời:
   - `dvocab-db`: PostgreSQL (Free)
   - `dvocab-api`: .NET 10 Docker Web Service (Free)
   - `dvocab-web`: Next.js Web Service (Free), tự nối `NEXT_PUBLIC_API_URL` sang `dvocab-api`
3. Sau ~3–5 phút build, web chạy công khai với HTTPS miễn phí tại `https://dvocab-web.onrender.com`!

*(Mẹo giữ Database miễn phí vĩnh viễn: gói Postgres Free của Render hết hạn sau 30 ngày — bạn có thể tạo 1 DB miễn phí trọn đời tại [Neon.tech](https://neon.tech) rồi dán `DATABASE_URL` vào Environment của `dvocab-api` trên Render.)*

---

## Gắn Tên miền Miễn phí (Free Custom Domain)
Bạn có thể lấy tên miền miễn phí hợp pháp và trỏ vào `dvocab-web` trên Render (**Settings → Custom Domains**):
1. **GitHub Student Developer Pack** *(nếu bạn dùng email sinh viên `.edu.vn`)*: Đăng ký tại [education.github.com](https://education.github.com/pack) để nhận **miễn phí 1 năm tên miền `.me` (Namecheap) / `.tech` / `.live`**.
2. **DigitalPlat FreeDomain** (`.dpdns.org` / `.qzz.io` — miễn phí trọn đời quản lý qua Cloudflare DNS): đăng ký tại [domain.digitalplat.org](https://domain.digitalplat.org).
3. **is-a.dev** (`dvocab.is-a.dev` — miễn phí trọn đời cho dự án lập trình): qua GitHub PR tại [is-a.dev](https://is-a.dev).

---

## Chạy trên máy Local
```powershell
# 1. Backend (.NET 10 — cổng 5080)
cd Backend
dotnet run --project src\DVocab.Api

# 2. Frontend (Next.js — cổng 3000)
cd Frontend
npm install
npm run dev
```
Tài khoản trải nghiệm có sẵn: `demo` / `Demo@123`.
