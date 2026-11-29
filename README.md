# Finance Planner

Ứng dụng web quản lý tài chính cá nhân full-stack giúp theo dõi thu chi theo thời gian thực, trực quan hóa cơ cấu chi tiêu qua biểu đồ, thiết lập ngân sách theo danh mục và theo dõi tiến độ tiết kiệm cho các mục tiêu Wishlist. Dự án được xây dựng cho đồ án cá nhân học phần **Phát triển ứng dụng web (PHY10615 – HK1 2026–2027)**.

- **Link Production (Vercel):** `[ĐIỀN LINK PRODUCTION VERCEL TẠI ĐÂY]` *(ví dụ: `https://finance-planner-xxx.vercel.app`)*
- **Kho mã nguồn (GitHub):** https://github.com/NguyenTrungKien-Kos/finance-planner
- **Nhật ký sử dụng AI:** [AI_LOG.md](./AI_LOG.md)

---

## Tài khoản Demo (dùng để kiểm thử & chấm bài)

| Thông tin | Giá trị |
|---|---|
| **Email** | `demo@financeplanner.local` |
| **Mật khẩu** | `Demo@123456` |
| **Dữ liệu mẫu** | 32 giao dịch (16 tháng này, 16 tháng trước, đủ 8 danh mục) & 3 mục tiêu Wishlist |

> Ngoài tài khoản demo, ứng dụng hỗ trợ đăng ký tài khoản mới bằng Email/Mật khẩu hoặc đăng nhập nhanh qua **GitHub OAuth**; dữ liệu của mỗi người dùng được tách biệt hoàn toàn theo `userId`.

---

## Ảnh chụp màn hình (trên Production)

> `[ĐIỀN ẢNH CHỤP MÀN HÌNH TỪ BẢN PRODUCTION VÀO THƯ MỤC docs/screenshots/ VÀ CẬP NHẬT ĐƯỜNG DẪN BÊN DƯỚI]`

| Màn hình | Ảnh minh họa |
|---|---|
| Đăng nhập (Email/Password & GitHub OAuth) | `![Đăng nhập](./docs/screenshots/login.png)` |
| Dashboard tổng quan, KPI & Biểu đồ cột 6 tháng | `![Dashboard](./docs/screenshots/dashboard.png)` |
| Biểu đồ tròn chi tiêu, Ngân sách & Wishlist | `![Biểu đồ và Ngân sách](./docs/screenshots/analytics-budget-wishlist.png)` |
| Lịch sử giao dịch, Bộ lọc URL & Giao diện Dark Mode / Mobile | `![Giao dịch và Dark Mode](./docs/screenshots/transactions-mobile.png)` |

---

## Công nghệ & Phiên bản chính

- **Framework & Runtime:** Next.js `16.4.6` (App Router, Turbopack, Cache Components), React `19.3.0`, TypeScript `5`
- **Giao diện & Biểu đồ:** Tailwind CSS `4.3.3` (`@theme`), shadcn/ui (Radix UI `1.8.1`), Lucide React `1.77.0`, Recharts `3.8.0`, `next-themes` `0.4.6`, Sonner `2.0.8`
- **Cơ sở dữ liệu & ORM:** PostgreSQL (Neon) + Prisma ORM `7.10.1` (`prisma-client` + `@prisma/adapter-pg`)
- **Xác thực & Validation:** Better Auth `1.7.27` (Credential + GitHub OAuth), Zod `4.6.7`
- **Kiểm thử & CI:** Vitest `5.1.1`, React Testing Library `16.3.3`, ESLint `9`, GitHub Actions

---

## Checklist tính năng

### Tính năng cốt lõi
- [x] Đăng ký / đăng nhập bằng Email + Mật khẩu và GitHub OAuth (Better Auth 1.7)
- [x] Hiển thị tên người dùng, avatar chữ cái đầu và nút đăng xuất
- [x] Quản lý giao dịch (CRUD): số tiền VND nguyên dương, mô tả 1–120 ký tự, Thu/Chi, 8 danh mục, ngày
- [x] Validate đầu vào phía server bằng Zod 4; hiển thị lỗi dưới từng trường và toast thông báo Sonner
- [x] Phân quyền theo `userId` bằng `requireUser()` ở mọi Page, Server Action và Route Handler (`updateMany`/`deleteMany` kèm `where: { id, userId }`)
- [x] Route Handler `GET /api/transactions` (trả `401` khi chưa đăng nhập, lọc theo `userId`)
- [x] Dashboard hiển thị nổi bật Số dư (`Tổng thu − Tổng chi`), biểu đồ tròn chi tiêu tháng hiện tại kèm bảng số liệu thay thế cho trình đọc màn hình (WCAG AA)
- [x] Lọc giao dịch phía server theo Thời gian (*Tháng này / Tháng trước / Tất cả*), Loại và Danh mục lưu trên URL (`searchParams`)
- [x] Quản lý Wishlist (CRUD) với thanh tiến độ `0–100%` (số dư âm → `0%`)
- [x] Thông báo toast mốc tiết kiệm (`50%`, `75%`, `100%`) chống lặp lại và có unit test cho hàm thuần

### Tính năng mở rộng
- [x] **Ngân sách theo danh mục mỗi tháng:** đặt/sửa/xoá hạn mức và cảnh báo tự động khi chạm `80%` / vượt `100%`
- [x] **Giao dịch định kỳ hàng tháng:** tự động sinh giao dịch đến hạn (chống sinh trùng bằng ràng buộc duy nhất `recurringId` + `recurringMonth`)
- [x] **Nhập / Xuất CSV qua Route Handler:** `GET /api/transactions/export` và `POST /api/transactions/import` có kiểm tra định dạng, giới hạn `1 MB` / `500` dòng và chống CSV formula injection
- [x] **Quy đổi đa tiền tệ (USD/EUR → VND):** lấy tỉ giá từ `open.er-api.com`, cache 1 giờ (`revalidate: 3600`), ghi rõ nguồn và có tỉ giá dự phòng
- [x] **Mục tiêu tiết kiệm có hạn chót:** tính toán gợi ý số tiền cần để dành mỗi tháng và cảnh báo quá hạn
- [x] **Báo cáo so sánh các tháng:** biểu đồ cột thu/chi 6 tháng gần nhất kèm phân tích xu hướng và bảng số liệu Accessibility
- [x] **PWA & Mobile Responsive:** Web App Manifest (`app/manifest.ts`), Service Worker an toàn (`public/sw.js`, không cache API/auth/HTML động), sidebar drawer và giao diện thẻ trên mobile
- [x] **Gợi ý danh mục tự động bằng Gemini API (Mức 5 – AI Exploration):** Route Handler `POST /api/ai/suggest-category` giữ `GEMINI_API_KEY` ở server, giới hạn `10` lượt/phút/người dùng và tự động che email/dãy số dài trước khi gửi prompt

### Kiểm thử & Quy trình
- [x] Unit test & Component test bằng Vitest + React Testing Library (`61` tests / `12` file)
- [x] GitHub Actions CI (`lint`, `typecheck`, `vitest run`, `build`)
- [ ] Playwright E2E *(tính năng khuyến khích, chưa triển khai)*

---

## Hướng dẫn chạy Local

### Yêu cầu môi trường
- **Node.js 24** (khớp với phiên bản cấu hình trong CI)
- PostgreSQL (khuyến nghị dùng Neon Free)

### Các bước cài đặt

1. **Clone repo và cài dependencies:**
   ```bash
   git clone https://github.com/NguyenTrungKien-Kos/finance-planner.git
   cd finance-planner
   npm ci
   ```

2. **Tạo file `.env` từ `.env.example` và điền các biến môi trường:**
   ```bash
   cp .env.example .env
   ```
   Các biến cần cấu hình trong `.env`:
   - `DATABASE_URL`: Chuỗi kết nối PostgreSQL (Neon)
   - `BETTER_AUTH_SECRET`: Chuỗi bí mật ngẫu nhiên (≥ 32 ký tự)
   - `BETTER_AUTH_URL`: URL ứng dụng (`http://localhost:3000` khi chạy local)
   - `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET`: Thông tin GitHub OAuth App (callback: `<BETTER_AUTH_URL>/api/auth/callback/github`)
   - `GEMINI_API_KEY`: API key Gemini dùng ở phía server cho tính năng gợi ý danh mục *(tuỳ chọn)*

3. **Chạy migration và seed dữ liệu mẫu (bao gồm tài khoản demo):**
   ```bash
   npx prisma migrate dev
   npx prisma db seed
   ```

4. **Khởi động server phát triển:**
   ```bash
   npm run dev
   ```
   Truy cập [http://localhost:3000](http://localhost:3000) và đăng nhập bằng tài khoản demo ở trên.

---

## Chạy kiểm thử & kiểm tra chất lượng

```bash
# Sinh kiểu route của Next.js
npx next typegen

# Kiểm tra ESLint
npm run lint

# Kiểm tra TypeScript
npm run typecheck

# Chạy toàn bộ unit test & component test (61 tests / 12 file)
npx vitest run

# Build production
npm run build
```

---

## Quyết định kỹ thuật & Giới hạn đã biết

### Quyết định kỹ thuật chính
1. **Lọc phía server bằng URL `searchParams`:** Thay vì lưu bộ lọc trong client state, bộ lọc thời gian/loại/danh mục được đồng bộ trực tiếp lên URL để Server Component truy vấn Prisma chính xác và người dùng có thể chia sẻ hoặc mở lại đúng góc nhìn lọc ở tab mới.
2. **Data Access Layer tập trung (`requireUser()`):** Mọi trang, Server Action và Route Handler đều xác thực session qua `requireUser()` và giới hạn truy vấn theo `userId`; thao tác sửa/xoá sử dụng `updateMany`/`deleteMany` kèm `where: { id, userId }` và kiểm tra `count` nhằm chặn truy cập chéo dữ liệu (IDOR).
3. **Dùng số nguyên (`Int`) cho tiền tệ VND:** Toàn bộ số tiền giao dịch, ngân sách và wishlist được lưu bằng số nguyên VND trong PostgreSQL và kiểm tra `.int().positive()` bằng Zod 4 để tránh sai số dấu phẩy động.
4. **Bảo vệ dữ liệu khi gọi Gemini API:** Chỉ thực hiện ở server qua `/api/ai/suggest-category`, giới hạn tần suất `10` lần/phút/người dùng và dùng hàm `sanitizeDescriptionForAI` để thay thế email, số điện thoại/số tài khoản trước khi gửi mô tả sang Gemini.
5. **Service Worker chỉ cache tài nguyên tĩnh:** `public/sw.js` bỏ qua hoàn toàn `/api/`, `/login`, `/register` và HTML động để không bao giờ lưu nhầm dữ liệu tài chính riêng tư hoặc trạng thái phiên đăng nhập.

### Giới hạn đã biết
- **Rate limit in-memory:** Bộ đếm giới hạn tốc độ gọi API gợi ý AI lưu trong RAM (`Map`), nên sẽ đặt lại khi serverless function trên Vercel khởi động lại hoặc chạy trên nhiều instance.
- **Lưu trạng thái thông báo trên `localStorage`:** Danh sách mốc Wishlist (`50%`, `75%`, `100%`) và cảnh báo ngân sách (`80%`, `100%`) đã thông báo được lưu theo `userId` trên `localStorage`, nên khi đổi trình duyệt hoặc xoá dữ liệu duyệt web, toast sẽ hiển thị lại một lần.
- **Giới hạn nhập CSV:** Hỗ trợ tối đa `500` dòng và dung lượng `1 MB` mỗi lần nhập, chỉ nhận đơn vị tiền tệ `VND`.
- **Chưa có E2E test:** Dự án hiện kiểm thử tự động bằng Vitest + React Testing Library (`61` tests), chưa tích hợp Playwright E2E.