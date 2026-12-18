# The High School AIQS Project

[Website](https://davbao-dev.github.io/AIQS_WEBSITE/) · [Hướng dẫn đóng góp bằng AI](HUONG-DAN.md) · [Đội ngũ](CONTRIBUTORS.md)

[Tin nội bộ](https://aiqs-high-school.equalsaffron64.chatgpt.site/noi-bo) · [Quản trị cho Ban Điều Hành](https://aiqs-high-school.equalsaffron64.chatgpt.site/admin)

Chỉ đưa nội dung công khai lên GitHub. Ban Điều Hành quản lý thông báo nội bộ, bài đăng và quyền thành viên trong cổng riêng.

Fork repo, thêm tài liệu vào thư mục của buổi học rồi gửi pull request về `main`. Khi pull request được hợp nhất, GitHub Actions kiểm tra và triển khai thư mục `dist/` lên GitHub Pages. Không cần quyền ghi vào repo gốc hoặc tài khoản quản trị website.

## Chạy thử

Dùng Node.js 22 trở lên. Chạy `node test.mjs`, `node build.mjs` rồi `python -m http.server 8080 --bind 127.0.0.1 --directory dist`. Mở http://127.0.0.1:8080/ để kiểm tra bản sẽ triển khai. Mỗi lần sửa học liệu, chạy lại lệnh build. GitHub Actions sử dụng thư mục sạch cho mỗi lần triển khai.

`node server.mjs` chỉ dùng cho trình biên tập cũ ở máy cá nhân. Máy chủ này đọc `public/`, không tổng hợp thư mục `materials/`. Đây không phải cổng phân quyền trực tuyến.

Logo AIQS ở `public/aiqs-wolf.svg`, nền tia ở `public/burst.svg`. Font Space Grotesk kèm giấy phép OFL trong `public/LICENSE`.

## Cổng nội dung trực tuyến

Mã máy chủ ở `cloud/worker.mjs`, giao diện ở `cloud/portal.html`. Chạy `npm ci --prefix cloud`, `node cloud/test.mjs` và `node cloud/bundle.mjs cloud/dist/worker.js` để kiểm tra và đóng gói Worker ESM kèm giao diện và thư viện jose. Đưa file kết quả vào `worker/index.js` của Sites cùng các migration. D1 dùng binding `DB` và migrations trong `cloud/drizzle/`. R2 dùng binding `BUCKET`. Email chủ sở hữu cấu hình qua biến bí mật `AIQS_OWNER` trong Sites. Đặt GOOGLE_CLIENT_ID trong Sites bằng mã OAuth Web của AIQS, khai báo đúng nguồn JavaScript `https://aiqs-high-school.equalsaffron64.chatgpt.site` trên Google Cloud. Không cần Client Secret. Khi có cấu hình này, chỉ Google cấp danh tính cho cổng. Máy chủ xác minh chữ ký và thời hạn của mã Google trong cookie HttpOnly, sau đó tra quyền theo email và mã người dùng ổn định. Khi chưa cấu hình Google, cổng dùng xác thực gốc của Sites. Chỉ triển khai sau lớp xác thực Sites để tránh tin vào tiêu đề do người dùng tự gửi.

Chạy `node cloud/test.mjs` bằng Node.js 22.13+ để kiểm tra bằng SQLite tạm. Site quản trị được triển khai riêng. GitHub Actions chỉ cập nhật trang công khai. API chỉ cho phép trang GitHub Pages đọc dữ liệu công khai qua CORS. Bản thử ở localhost chỉ để kiểm tra dữ liệu tĩnh và giao diện.
