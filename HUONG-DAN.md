# Gửi tài liệu cho AIQS bằng AI

**Fork → nhờ AI thêm nội dung → gửi pull request.** Bạn dùng tài khoản GitHub của mình. Khi người phụ trách hợp nhất thay đổi, website sẽ tự cập nhật. Mọi tệp trong fork công khai và pull request đều có thể được người khác đọc.

1. [Tạo fork](https://github.com/DavBao-dev/AIQS_WEBSITE/fork). Nếu đã có fork, chọn **Sync fork** trước khi bắt đầu.
2. Mở fork bằng công cụ AI có quyền sửa mã. Đính kèm tài liệu, ảnh và yêu cầu. Sao chép prompt dưới đây rồi thay nội dung trong ngoặc vuông.
3. Kiểm tra phần thay đổi. Nếu AI chưa mở pull request, chọn **Contribute → Open pull request** trên GitHub, đích là `DavBao-dev/AIQS_WEBSITE` nhánh `main`. Ghi rõ nhánh học, số buổi và nội dung bạn đã kiểm tra.

## Prompt gửi cho AI

```text
Hãy đóng góp học liệu cho The High School AIQS Project trên fork của tôi.
Đọc HUONG-DAN.md và CONTRIBUTORS.md trước khi thực hiện.
GitHub của tôi là [@username]. Nhánh học [AP hoặc VOAI], Buổi [01–16].
Tên buổi [tên]. Nội dung tôi gửi [ảnh bìa, PDF, URL công khai, HTML hoặc mô tả mô phỏng].
Tạo nhánh mới từ main đã đồng bộ. Chỉ sửa thư mục materials/<nhánh>/<buổi>/
và thêm tài khoản của tôi vào CONTRIBUTORS.md nếu chưa có.
Đọc session.json hiện có, bảo toàn các phần và tài liệu khác.
Dùng đúng mẫu dưới đây. Nếu thiếu ảnh hoặc tài liệu thì hỏi tôi, không tự bịa.
Không thêm quiz, không sửa workflow, không đưa thông tin riêng tư vào repo.
Chạy node build.mjs và node test.mjs. Kiểm tra ảnh, link và mô phỏng có liên quan.
Commit và push nhánh lên fork của tôi. Mở pull request về
DavBao-dev/AIQS_WEBSITE:main và gửi lại link cho tôi. Không tự merge.
```

## Quy ước tệp

Dùng đúng `materials/AP/01/` đến `materials/AP/16/` hoặc `materials/VOAI/01/` đến `materials/VOAI/16/`. Tên tệp chỉ gồm chữ Latin không dấu, số, dấu gạch dưới hoặc gạch ngang và phần mở rộng. Đặt tệp cạnh `session.json` của buổi đó. Không cần sửa `public/content.js`, `dist/` hay đăng nhập CMS.

Ví dụ cấu trúc của `materials/VOAI/05/session.json` khi đăng cả hai mục. Nếu chỉ đăng tài liệu, bỏ khối `visual`. Nếu chỉ đăng mô phỏng, bỏ khối `library`. Luôn giữ phần đã có do thành viên khác đóng góp.

```json
{
  "library": {
    "title": "Hồi quy tuyến tính",
    "cover": "bia.webp",
    "links": [
      {"label": "Slide bài giảng", "url": "slide.pdf"}
    ]
  },
  "visual": {
    "title": "Độ dốc của đường hồi quy",
    "file": "hoi-quy.html"
  }
}
```

- **Kho học liệu** cần một ảnh riêng 16∶9, JPG, PNG hoặc WebP tối đa 5 MB. Thêm một hoặc nhiều phần tử vào `links`. Mỗi `url` là tên PDF tối đa 20 MB hoặc đường dẫn HTTPS đã kiểm tra quyền xem ở cửa sổ ẩn danh.
- **Interactive Theory** nhận một file HTML độc lập tối đa 2 MB. Gộp các khái niệm trong cùng buổi vào một file nếu cần. Dùng JavaScript và CSS nội tuyến, không dùng mạng, tài khoản, thư viện ngoài hoặc lưu trữ. Không có quiz hay chấm điểm.
- **Kiểm tra** bằng Node.js 22 trở lên với `node build.mjs` và `node test.mjs`. Xem cách mở bản thử trong [README](README.md). Kiểm tra nội dung và mã HTML trước khi merge. Nếu lần đầu gửi từ fork, người phụ trách có thể cần cho phép GitHub chạy kiểm thử.
- **Sau khi merge**, xem [trạng thái triển khai](https://github.com/DavBao-dev/AIQS_WEBSITE/actions/workflows/pages.yml). Mở [Kho học liệu](https://davbao-dev.github.io/AIQS_WEBSITE/#library) hoặc [Interactive Theory](https://davbao-dev.github.io/AIQS_WEBSITE/#theory) khi deploy thành công.

## Prompt tạo nội dung

### Prompt nhờ AI chuẩn bị ảnh bìa

Thay phần trong ngoặc vuông và gửi kèm logo AIQS nếu muốn sử dụng logo.

> Thiết kế một ảnh bìa ngang 16∶9 cho [nhánh], Buổi [số], chủ đề [tên]. Dùng một hình ảnh chính thể hiện [khái niệm cụ thể]. Phong cách poster hình học, nền #F0F0F0, nét đen #141414, điểm nhấn xanh #8AF45F. Giữ chủ thể trong vùng giữa 80% khung. Không thêm chữ hoặc logo tự chế. Xuất PNG hoặc WebP dưới 5 MB. Tránh dùng hình, số liệu hoặc công thức chưa kiểm chứng.

### Tạo Interactive Theory với AI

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

## Đăng và sửa tin trên News & Feeds

[Trang công khai](https://davbao-dev.github.io/AIQS_WEBSITE/#news) · [Tin nội bộ](https://aiqs-high-school.equalsaffron64.chatgpt.site/noi-bo) · [Cổng quản trị](https://aiqs-high-school.equalsaffron64.chatgpt.site/admin)

| Người dùng | Quyền |
| --- | --- |
| Người ngoài | Xem tin công khai, học liệu và mô phỏng miễn phí, không cần đăng nhập |
| Thành viên dự án | Như người ngoài, được đọc thêm tin nội bộ sau khi đăng nhập |
| Ban Điều Hành | Đăng, sửa, gỡ bài và tài liệu trực tuyến, quản lý quyền, đọc tin nội bộ |

### Cấp và thu hồi quyền

Chọn **Đăng nhập bằng Google** và dùng Gmail hoặc Google Workspace. Chủ sở hữu dùng đúng Gmail đã tạo cổng AIQS. Trong **Quản lý thành viên**, nhập chính xác email Google của người cần thêm. Chọn **Thành Viên Dự Án** hoặc **Ban Điều Hành**, bấm **Cập nhật quyền** rồi xác nhận. Chỉ cấp quyền Ban Điều Hành cho người cần quản trị toàn bộ nội dung và tài khoản.

Gửi đường dẫn Tin nội bộ cho thành viên. Đăng nhập thành công nhưng vẫn thấy **Người ngoài** thì kiểm tra email đang chọn và email được cấp quyền. Khi phiên Google hết hạn, tải lại trang và đăng nhập lại. Chọn **Đăng xuất** sau khi dùng máy chung. Hệ thống không tự gửi thư. Để thu hồi, chọn **Đổi quyền** bên cạnh email, đổi về **Người ngoài** và xác nhận. Người bị thu hồi không tải được tin hoặc ảnh nội bộ mới kể từ lần kiểm tra tiếp theo. Nội dung đã tải xuống hay chụp màn hình trước đó vẫn có thể còn trên thiết bị của họ.

### Soạn và chỉnh sửa

1. Mở cổng quản trị, chọn **News & Feeds** và điền tiêu đề. Mặc định **Chỉ thành viên**. Chọn **Công khai** nếu bài dành cho tất cả học viên.
2. Nhập lời dẫn. Đặt con trỏ ở vị trí muốn chèn ảnh rồi chọn một hoặc nhiều ảnh, hoặc dán ảnh trực tiếp. Dùng JPG, PNG hoặc WebP. Tối đa 8 ảnh, 5 MB mỗi ảnh và 24 MB mỗi lần đăng.
3. Di chuyển ký hiệu như `[[anh-1]]` sang dòng khác để đổi vị trí ảnh. Viết mô tả ngắn cho từng ảnh, thêm liên kết HTTPS nếu cần và mở **Xem trước bài đăng**. Bấm nút đăng theo phạm vi đã chọn.
4. Trong **Quản lý bài đã đăng**, bấm **Sửa** để thay đổi nội dung, ảnh và phạm vi. Không chọn tệp mới nếu muốn giữ tệp cũ. Dùng **Gỡ ảnh** để bỏ ảnh. Dùng **Gỡ** ở danh sách để gỡ cả bài. Tải lại trang người đọc để kiểm tra.
5. Để đăng học liệu hoặc mô phỏng trực tiếp, chọn **Kho học liệu** hoặc **Interactive Theory**, chọn nhánh và buổi rồi làm theo biểu mẫu. Các mục này luôn công khai. Nếu trùng một buổi đã có trong GitHub, bản trực tuyến được ưu tiên. Gỡ bản trực tuyến sẽ hiện lại bản từ GitHub.

**Không đưa tin, danh sách email hoặc ảnh nội bộ vào GitHub.** Bảng tin nội bộ chỉ dùng cổng trực tuyến. Chuyển tin từng công khai sang nội bộ không thể thu hồi bản sao mà người đọc đã có. Tài liệu liên kết từ dịch vụ khác như Google Drive vẫn dùng thiết lập chia sẻ ở dịch vụ đó.
