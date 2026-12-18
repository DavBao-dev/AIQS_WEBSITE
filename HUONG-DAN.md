# Hướng dẫn đăng học liệu và tạo Interactive Theory bằng AI

**Một nhánh, một số buổi, hai mục độc lập.** Ví dụ, AP Buổi 03 có thể có một ảnh bìa với ba tài liệu trong Kho học liệu và một mô phỏng trong Interactive Theory. Đăng trước một trong hai mục cũng được. Buổi chưa có nội dung sẽ ẩn.

| Mục | Cần chuẩn bị | Người học sẽ thấy |
| --- | --- | --- |
| Kho học liệu | Một ảnh bìa riêng và ít nhất một PDF hoặc link HTTPS | Một thẻ ảnh trong gallery. Bấm vào thẻ để chọn tài liệu. |
| Interactive Theory | Một file HTML chạy độc lập | Mô phỏng để thay đổi tham số và quan sát khái niệm. Không có quiz, đáp án hay điểm số. |

## 1. Mở trang quản trị

Nếu bạn chỉ soạn nội dung, hãy chuẩn bị file theo mục 2 hoặc 3 và gửi cho người phụ trách đăng. Ghi rõ nhánh, số buổi, tiêu đề và tên từng tài liệu.

Người đăng cần Node.js 22 trở lên. Lần đầu, tải mã nguồn từ [GitHub AIQS](https://github.com/DavBao-dev/AIQS_WEBSITE) hoặc chạy lệnh sau trong PowerShell nếu đã có Git.

```powershell
git clone https://github.com/DavBao-dev/AIQS_WEBSITE.git
Set-Location AIQS_WEBSITE
node server.mjs
```

Những lần sau, mở PowerShell tại thư mục có `server.mjs`. Với bản clone, chạy `git pull --ff-only` khi thư mục làm việc sạch rồi chạy `node server.mjs`. Giữ cửa sổ mở. Truy cập [Quản trị theo buổi](http://127.0.0.1:4278/admin). Dừng máy chủ bằng Ctrl+C khi xong.

Đối chiếu **nhánh và số buổi từ 01 đến 16** trong [đề cương AP Microeconomics](https://drive.google.com/file/d/1YMy0BhcqdX8GGnTp5TpvAHf_9yCcvqOm/view) hoặc [đề cương VOAI](https://drive.google.com/file/d/1Cmp2C1IvGIKElDR9DM7_5jSC8gYtOl2S/view). Mỗi mục chỉ có một bản ghi cho cùng nhánh và buổi. Nếu đã có, bấm **Sửa** ở danh sách **Đã lưu**.

## 2. Đăng một buổi trong Kho học liệu

1. Chuẩn bị một ảnh ngang 16∶9 riêng cho buổi, gợi ý 1600 × 900 px. Dùng JPG, PNG hoặc WebP tối đa 5 MB. Đặt chi tiết quan trọng gần giữa để tránh bị cắt khi hiển thị.
2. Chọn **Kho học liệu**, nhánh, số buổi và nhập tên buổi. Chọn ảnh ở **Ảnh bìa riêng cho buổi học**. Kiểm tra khung xem trước.
3. Nhập tên hiện cho người học, chẳng hạn “Slide bài giảng”. Chọn **Tải PDF lên** với PDF tối đa 20 MB hoặc **Đường dẫn HTTPS** với link Google Drive, video, notebook hoặc tài liệu khác. Thử mở link ở cửa sổ ẩn danh để kiểm tra quyền xem.
4. Bấm **+ Thêm tài liệu** cho mỗi file tiếp theo của cùng buổi. Đặt tên rõ ràng để người học phân biệt các file.
5. Bấm **Lưu buổi**. Tải lại [Kho học liệu](http://127.0.0.1:4278/#library), tìm đúng nhánh và kiểm tra ảnh bìa, thứ tự buổi, từng tệp và từng link.

### Prompt nhờ AI chuẩn bị ảnh bìa

Thay phần trong ngoặc vuông và gửi kèm logo AIQS nếu muốn sử dụng logo.

> Thiết kế một ảnh bìa ngang 16∶9 cho [nhánh], Buổi [số], chủ đề [tên]. Dùng một hình ảnh chính thể hiện [khái niệm cụ thể]. Phong cách poster hình học, nền #F0F0F0, nét đen #141414, điểm nhấn xanh #8AF45F. Giữ chủ thể trong vùng giữa 80% khung. Không thêm chữ hoặc logo tự chế. Xuất PNG hoặc WebP dưới 5 MB. Tránh dùng hình, số liệu hoặc công thức chưa kiểm chứng.

## 3. Tạo Interactive Theory với AI

Chọn **một quan hệ cần quan sát**. Ví dụ, khi thay đổi hệ số góc thì đường thẳng xoay thế nào. Gửi cho AI phần lý thuyết đã duyệt, định nghĩa biến, miền giá trị và vài trường hợp đã tính tay. Chỉ gửi tài liệu được phép chia sẻ.

### Prompt tạo mô phỏng

Sao chép cả khối sau, điền những chỗ trong ngoặc vuông.

```text
Bạn viết mô phỏng tương tác bằng tiếng Việt cho AIQS.
Nhánh [AP hoặc VOAI], Buổi [số], tên [khái niệm].
Điều cần nhìn ra sau khi thao tác là [một quan hệ cụ thể].
Lý thuyết đã duyệt, công thức, giả định và đơn vị [dán nội dung].
Biến được điều chỉnh [tên, min, max, bước, giá trị mặc định].
Kết quả phải đúng với các trường hợp [đầu vào và đầu ra đã kiểm tra].

Tạo một file HTML hoàn chỉnh có <!doctype html>, <html>, <head>,
<meta charset="utf-8">, meta viewport, <body> và </html>.
Đặt CSS trong <style>, JavaScript trong <script> của cùng file.
Dùng SVG hoặc Canvas thuần. Không CDN, thư viện ngoài, import, API,
fetch, iframe lồng, đăng nhập, lưu trữ, theo dõi hay truy cập trang cha.
File phải chạy trong iframe sandbox="allow-scripts" khi mất mạng.
Dùng nhãn và đơn vị rõ ràng, hỗ trợ chuột, bàn phím và cảm ứng.
Điều chỉnh biến phải cập nhật hình và số ngay. Có nút Đặt lại.
Thêm một câu ngắn giải thích điều đang thay đổi, xử lý giá trị biên.
Không tạo quiz, câu hỏi kiểm tra, đáp án, chấm điểm hoặc tiến độ.
Màu #141414, #F0F0F0, #8AF45F. Hình dễ đọc từ chiều rộng 320 px.
Xuất một file .html dưới 2 MB. Nếu không đính kèm được, chỉ trả mã HTML.
```

Nếu AI chỉ trả mã, sao chép từ `<!doctype html>` đến `</html>` vào VS Code hoặc Notepad, bỏ dấu rào Markdown. Lưu UTF-8, chọn **All files** và đặt tên như `voai-05.html`. Kiểm tra không có đuôi `.txt`.

**Kiểm tra trước khi đăng**. Nhờ người phụ trách chuyên môn đối chiếu công thức, đơn vị, ít nhất ba bộ giá trị gồm mặc định và hai biên. Nhờ người biết mã kiểm tra file trước khi chạy. Loại bỏ yêu cầu mạng, đoạn mã bị làm rối hoặc yêu cầu quyền truy cập. Thử kéo nhanh, đặt lại và xem trên điện thoại. Nếu có lỗi, dùng mẫu sau.

> Sửa file HTML đính kèm. Khi [thao tác] với [giá trị], hiện tại [kết quả sai]. Kết quả mong đợi là [kết quả đúng và lý do]. Giữ nguyên các phần đã hoạt động và giới hạn chạy ngoại tuyến. Trả lại toàn bộ file HTML.

Trong **Quản trị theo buổi**, chọn **Interactive Theory**, nhánh, buổi và tên khái niệm. Chọn file HTML rồi bấm **Lưu buổi**. Tải lại [Interactive Theory](http://127.0.0.1:4278/#theory), chọn nhánh và buổi. Kiểm tra thao tác ngay trong trang. Link riêng có dạng `/#theory/VOAI/5` với số buổi không có số 0 ở đầu. Chỉ chia sẻ link dùng tên miền thật khi trang đã triển khai.

## 4. Sửa, gỡ và đưa thay đổi lên website

- **Sửa** giữ lại tệp hiện có nếu bạn để trống ô chọn file. **Bỏ tài liệu** loại một tài liệu khỏi buổi sau khi lưu. **Gỡ** loại cả buổi khỏi chuyên mục đã chọn.
- **Lưu buổi chỉ cập nhật máy đang chạy CMS**. Nếu cùng biên tập, nên giao một người tổng hợp mỗi đợt. Các thành viên sửa trên bản sao riêng cần kiểm tra xung đột trong `public/content.js`.
- Ảnh, PDF và HTML tải lên nằm trong `public/uploads/` với tên theo nội dung. Khi gỡ hoặc thay file, file cũ vẫn nằm trên đĩa. Chỉ đưa lên Git những tệp được duyệt. Không tải tài liệu riêng tư, khóa API hoặc danh sách học viên lên website.
- Người phụ trách Git chạy các lệnh sau tại thư mục repo. Kiểm tra từng đường dẫn mới trong `public/content.js` và chỉ thêm đúng tệp liên quan. Thay đường dẫn mẫu trong lệnh bằng tên thật, lặp lại cho từng file. Với thay đổi chỉ gỡ bài, bỏ qua dòng thêm tệp.

```powershell
node test.mjs
git status --short --untracked-files=all
git diff -- public/content.js
git add public/content.js
git add -- public/uploads/TEN-TEP-THAT
git diff --cached --stat
git commit -m "Cap nhat hoc lieu va mo phong theo buoi"
git push
```

Nếu Git báo xung đột, giữ lại bản đang sửa và nhờ người phụ trách hợp nhất trước khi đẩy tiếp. Khi triển khai, chỉ xuất bản thư mục `public/`. Kiểm tra lại ảnh, tài liệu và mô phỏng trên tên miền thật. Không công khai máy chủ quản trị cục bộ.
