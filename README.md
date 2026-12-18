# The High School AIQS Project

Chạy bằng Node.js 22 trở lên, không cần npm install. Mở PowerShell trong thư mục này và chạy `node server.mjs`. Giữ cửa sổ đó mở khi quản trị.

- Website http://127.0.0.1:4278/
- Quản trị http://127.0.0.1:4278/admin
- Kiểm thử trên bản sao tạm bằng `node test.mjs`.

CMS chỉ chạy trên máy này. Chọn nhánh, nhập tiêu đề và nội dung hoặc URL HTTPS công khai của tài liệu. Bài mới đứng đầu hàng. Sau khi lưu, tải lại trang học liệu để xem. Sao lưu public/content.js trước khi thay đổi nhiều bài. Không đưa server quản trị ra Internet.

Mở public/index.html để xem web tĩnh ngoại tuyến. Nếu triển khai tĩnh, chỉ đưa thư mục public lên hosting và cập nhật lại content.js sau khi biên tập. Các liên kết ngoài cần Internet.

Bản đầu có 8 bài đọc minh họa tự biên soạn. Các số liệu 2 nhánh, 16 buổi mỗi nhánh và miễn phí mô tả chương trình, chưa có thống kê kết quả học viên. Kiểm tra thời hạn đợt tháng 12/2026 trước khi đăng. Sửa tin, liên kết và giới thiệu ở public/app.js. Đầu sói trong public/aiqs-wolf.svg được vẽ theo logo AIQS. Nền tia xanh và dấu sao nằm trong public/burst.svg. Font Space Grotesk kèm giấy phép OFL trong public/LICENSE.

## Interactive Theory

Hai nhánh AP Microeconomics và VOAI có 16 buổi mỗi nhánh. Mỗi buổi có câu luyện tập tự biên soạn theo đề cương, kèm phản hồi. AP buổi 01 có đồ thị cung cầu. VOAI buổi 05 có mô phỏng hồi quy tuyến tính. Tiến độ được lưu trong localStorage của trình duyệt.

Các URL có thể chia sẻ theo mẫu `/#theory/AP/1` và `/#theory/VOAI/5`. Thay nội dung câu hỏi tại `public/theory.js` trong mảng sessions của mỗi nhánh. Chỉ số đáp án đúng tính từ 0. CMS hiện quản lý kho học liệu riêng.

Nguồn thứ tự buổi học: [AP Microeconomics](https://drive.google.com/file/d/1YMy0BhcqdX8GGnTp5TpvAHf_9yCcvqOm/view) và [VOAI](https://drive.google.com/file/d/1Cmp2C1IvGIKElDR9DM7_5jSC8gYtOl2S/view).
