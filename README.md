# The High School AIQS Project

[Website](https://davbao-dev.github.io/AIQS_WEBSITE/) · [Hướng dẫn đóng góp bằng AI](HUONG-DAN.md) · [Đội ngũ](CONTRIBUTORS.md)

Fork repo, thêm tài liệu vào thư mục của buổi học rồi gửi pull request về `main`. Khi pull request được hợp nhất, GitHub Actions kiểm tra và triển khai thư mục `dist/` lên GitHub Pages. Không cần quyền ghi vào repo gốc hoặc tài khoản quản trị website.

## Chạy thử

Dùng Node.js 22 trở lên. Chạy `node test.mjs`, `node build.mjs` rồi `python -m http.server 8080 --bind 127.0.0.1 --directory dist`. Mở http://127.0.0.1:8080/ để kiểm tra bản sẽ triển khai. Mỗi lần sửa học liệu, chạy lại lệnh build. GitHub Actions sử dụng thư mục sạch cho mỗi lần triển khai.

`node server.mjs` chỉ dùng cho trình biên tập cũ ở máy cá nhân. Máy chủ này đọc `public/`, không tổng hợp thư mục `materials/`. Không có trang quản trị công khai.

Logo AIQS ở `public/aiqs-wolf.svg`, nền tia ở `public/burst.svg`. Font Space Grotesk kèm giấy phép OFL trong `public/LICENSE`.
