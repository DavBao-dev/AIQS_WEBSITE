# The High School AIQS Project

[Bộ tạo Interactive Theory](interactive-kit/README.md) · [HTML mẫu](interactive-kit/templates/interactive-template.html) · [6 prompt cho AI](interactive-kit/PROMPTS.md) · [Phiếu duyệt](interactive-kit/CHECKLIST.md)

[Website](https://davbao-dev.github.io/AIQS_WEBSITE/) · [Hướng dẫn đóng góp bằng AI](HUONG-DAN.md) · [Đội ngũ](CONTRIBUTORS.md)

[Tin nội bộ](https://aiqs-portal.davidtuber710.workers.dev/noi-bo) · [Quản trị cho Ban Điều Hành](https://aiqs-portal.davidtuber710.workers.dev/admin)

Chỉ đưa nội dung công khai lên GitHub. Ban Điều Hành quản lý thông báo nội bộ, bài đăng và quyền thành viên trong cổng riêng.

Fork repo, thêm tài liệu vào thư mục của buổi học rồi gửi pull request về `main`. Khi pull request được hợp nhất, GitHub Actions kiểm tra và triển khai thư mục `dist/` lên GitHub Pages. Không cần quyền ghi vào repo gốc hoặc tài khoản quản trị website.

## Chạy thử

Dùng Node.js 22 trở lên. Chạy `node test.mjs`, `node build.mjs` rồi `python -m http.server 8080 --bind 127.0.0.1 --directory dist`. Mở http://127.0.0.1:8080/ để kiểm tra bản sẽ triển khai. Mỗi lần sửa học liệu, chạy lại lệnh build. GitHub Actions sử dụng thư mục sạch cho mỗi lần triển khai.

`node server.mjs` chỉ dùng cho trình biên tập cũ ở máy cá nhân. Máy chủ này đọc `public/`, không tổng hợp thư mục `materials/`. Đây không phải cổng phân quyền trực tuyến.

Logo AIQS ở `public/aiqs-wolf.svg`, nền tia ở `public/burst.svg`. Font Space Grotesk kèm giấy phép OFL trong `public/LICENSE`.

## Cổng nội dung trực tuyến

Mã máy chủ ở `cloud/worker.mjs`, giao diện ở `cloud/portal.html`. Chạy `npm ci --prefix cloud`, `node cloud/test.mjs` và `node cloud/bundle.mjs cloud/dist/worker.js` để kiểm tra và đóng gói Worker ESM kèm giao diện và thư viện jose. Cloudflare Workers dùng cloud/independent.mjs với D1 (DB), KV (FILES) và mã OAuth Web GOOGLE_CLIENT_ID cấu hình trong cloud/wrangler.jsonc. Giữ AIQS_OWNER trong Workers Secrets. Thêm nguồn JavaScript https://aiqs-portal.davidtuber710.workers.dev trong Google Cloud. Khi thiếu cấu hình, cổng sẽ từ chối truy cập. Sau khi đóng gói, vào thư mục cloud, chạy `wrangler d1 migrations apply DB --remote` nếu có migration mới, sau đó chạy `wrangler deploy`.

Chạy `node cloud/test.mjs` bằng Node.js 22.13+ để kiểm tra bằng SQLite tạm. Site quản trị được triển khai riêng. GitHub Actions chỉ cập nhật trang công khai. API chỉ cho phép trang GitHub Pages đọc dữ liệu công khai qua CORS. Bản thử ở localhost chỉ để kiểm tra dữ liệu tĩnh và giao diện.
