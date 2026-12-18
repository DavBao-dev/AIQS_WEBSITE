# The High School AIQS Project

[Bộ tạo Interactive Theory](interactive-kit/README.md) · [HTML mẫu](interactive-kit/templates/interactive-template.html) · [6 prompt cho AI](interactive-kit/PROMPTS.md) · [Phiếu duyệt](interactive-kit/CHECKLIST.md)

[Website](https://aiqs-portal.davidtuber710.workers.dev/) · [Hướng dẫn đóng góp bằng AI](HUONG-DAN.md) · [Đội ngũ](CONTRIBUTORS.md)

[Tin nội bộ](https://aiqs-portal.davidtuber710.workers.dev/noi-bo) · [Quản trị cho Ban Điều Hành](https://aiqs-portal.davidtuber710.workers.dev/admin)

Chỉ đưa nội dung công khai lên GitHub. Ban Điều Hành quản lý thông báo nội bộ, bài đăng và quyền thành viên trong cổng riêng.

Fork repo, thêm tài liệu vào thư mục của buổi học rồi gửi pull request về `main`. Khi pull request được hợp nhất, GitHub Actions kiểm tra và triển khai thư mục `dist/` lên GitHub Pages. Không cần quyền ghi vào repo gốc hoặc tài khoản quản trị website.

## Chạy thử

Dùng Node.js 22 trở lên. Chạy `node test.mjs`, `node build.mjs` rồi `python -m http.server 8080 --bind 127.0.0.1 --directory dist`. Mở http://127.0.0.1:8080/ để kiểm tra bản sẽ triển khai. Mỗi lần sửa học liệu, chạy lại lệnh build. GitHub Actions sử dụng thư mục sạch cho mỗi lần triển khai.

`node server.mjs` chỉ dùng cho trình biên tập cũ ở máy cá nhân. Máy chủ này đọc `public/`, không tổng hợp thư mục `materials/`. Đây không phải cổng phân quyền trực tuyến.

Logo AIQS ở `public/aiqs-wolf.svg`, nền tia ở `public/burst.svg`. Font Space Grotesk kèm giấy phép OFL trong `public/LICENSE`.

## Cổng nội dung trực tuyến

Mã máy chủ ở `cloud/worker.mjs`, giao diện ở `cloud/portal.html`. Chạy `npm ci --prefix cloud`, `node cloud/test.mjs` và `node cloud/bundle.mjs cloud/dist/worker.js` để kiểm tra và đóng gói Worker ESM kèm giao diện và thư viện jose. Cloudflare Workers dùng cloud/independent.mjs với D1 (DB), KV (FILES) và mã OAuth Web GOOGLE_CLIENT_ID cấu hình trong cloud/wrangler.jsonc. Giữ AIQS_OWNER trong Workers Secrets. Thêm nguồn JavaScript https://aiqs-portal.davidtuber710.workers.dev trong Google Cloud. Khi thiếu cấu hình, cổng sẽ từ chối truy cập.

### Triển khai Cloudflare

Dùng Node.js 22.13+ tại thư mục gốc. Chạy lệnh build sau khi lấy mã đã duyệt từ main.

~~~sh
npm ci --prefix cloud && node cloud/build.mjs
~~~

Lệnh này chạy kiểm thử, đóng gói backend và tạo lại cloud/dist/static chỉ chứa tài sản công khai. Không lưu tệp cá nhân ở đó. Nếu có migration mới, sao lưu trước rồi chạy lệnh đầu bên dưới. Lệnh thứ hai triển khai cả website lẫn API.

~~~sh
npx wrangler@4.176.0 d1 migrations apply DB --remote --config cloud/wrangler.jsonc
npx wrangler@4.176.0 deploy --config cloud/wrangler.jsonc
~~~

Để tự động hóa, vào Settings → Builds của Worker aiqs-portal, kết nối đúng repo AIQS_WEBSITE, chọn main và thư mục gốc. Dùng lệnh build phía trên và lệnh deploy thứ hai. Tắt triển khai các nhánh khác. Khi chưa kết nối, người quản trị chạy thủ công. Kiểm tra phiên bản trong Deployments sau mỗi lần phát hành. GitHub Actions vẫn cập nhật [bản dự phòng giao diện](https://davbao-dev.github.io/AIQS_WEBSITE/) độc lập. Bản này lấy tin công khai từ cùng API.

### Sao lưu và khôi phục

- Mỗi ngày lúc 02:15 giờ Việt Nam, Worker sao chép hai bảng members và entries vào vùng KV riêng BACKUPS, khóa db/YYYY-MM-DD.json theo ngày UTC. Bản sao bao gồm dữ liệu nội bộ. Không đưa lên GitHub hoặc đặt trong thư mục web.
- Mỗi tệp mới tải lên FILES được sao chép sang BACKUPS tại files/<tên tệp> khi tải lên. Bản sao tệp và từng bản JSON tự hết hạn sau 30 ngày kể từ khi tạo. Tệp gốc trong FILES không có thời hạn này. Bản sao cùng tài khoản Cloudflare, vẫn dùng chung hạn mức KV. Mỗi lần tải tệp cần hai lượt ghi. Theo dõi lỗi Cron và dung lượng trong dashboard.
- Để kiểm tra, vào thư mục cloud và chạy `wrangler kv key list --binding BACKUPS --remote --prefix db/`. Dùng Wrangler KV key get với binding BACKUPS để lưu bản cần khôi phục vào nơi riêng tư.
- Khi cần khôi phục, tạm dừng chỉnh sửa và xuất D1 hiện tại trước. Ưu tiên [D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/) để quay lại trước sự cố. Nếu dùng JSON, tạo D1 thử với cùng migrations, nạp từng dòng của hai bảng bằng câu lệnh có tham số, giữ nguyên id, revision và quyền. Đối chiếu danh sách quản trị và tệp trước khi chuyển sang bản phục hồi. Với tệp bị mất, chép dữ liệu nhị phân từ BACKUPS sang FILES, bỏ tiền tố files/ và giữ nguyên tên. Kiểm tra khách không xem được tin nội bộ.

### High School Phải Cool 2026

Trang chủ và #cool đếm ngược đến 00:00 ngày 01/01/2027 giờ Việt Nam. Khi hết hạn, nút đăng ký trên trang chương trình được ẩn. Việc đóng nhận phản hồi trên Google Forms do Ban Điều Hành thực hiện riêng.

Mở biểu mẫu đăng ký → Thêm → Apps Script → Kích hoạt để kiểm tra lịch syncAIQS mỗi 15 phút. Hàm này gửi tổng số lượt, kể cả các lượt trùng, đến /api/cool-count. Trang đọc lại mỗi 5 phút và hiển thị giờ máy chủ nhận dữ liệu. Khi có lỗi, xem mục Thực thi của Apps Script. Để dừng đồng bộ sau chiến dịch, xóa lịch syncAIQS. Khóa gửi dữ liệu nằm trong User Properties của người tạo lịch. Khi đổi tài khoản chạy, chạy pairAIQS trên tài khoản mới, thay dấu vân tay SHA-256 trong cloud/worker.mjs, triển khai lại rồi chạy startAIQS. Không đưa khóa gốc vào Git.
