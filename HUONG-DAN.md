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

## Đăng tin trên News & Feeds

Mỗi bài là một phần tử trong danh sách `window.newsPosts` ở [public/posts.js](public/posts.js). Bài mới nhất hiện trước. Với hai bài cùng ngày, bài đặt trước trong file sẽ hiện trước. Mục **Đã lưu** chỉ lưu trên trình duyệt của người đọc. Feed không tự lấy tin từ Facebook.

Khi muốn đăng tin, gửi cho AI nội dung đã duyệt, ngày đăng, ảnh và liên kết kèm prompt sau.

```text
Trong fork AIQS_WEBSITE của tôi, tạo nhánh mới từ main đã đồng bộ.
Thêm một bài vào đầu danh sách trong public/posts.js. Giữ các bài cũ.
Dùng id tiếng Việt không dấu, chữ thường, gạch nối, duy nhất và khác saved.
date là ngày đăng YYYY-MM-DD, title là tiêu đề, body là nội dung văn bản
thuần, dùng \n\n để ngắt đoạn. Dùng cú pháp JSON với dấu ngoặc kép và
không thêm dấu phẩy cuối mảng hoặc dấu chấm phẩy sau mảng.
Nếu có ảnh, lưu ở public/post-<id>.webp hoặc .jpg hoặc .png dưới 5 MB.
image là tên file không có đường dẫn thư mục. alt mô tả ảnh.
Nếu có nút, link là URL HTTPS hoặc #cool, #library, #theory, #contact.
label là chữ trên nút. Bỏ cặp trường tương ứng khi không có ảnh hoặc nút.
Ngày đăng, nội dung và link [điền thông tin đã duyệt].
Chạy node build.mjs và node test.mjs rồi mở pull request về
DavBao-dev/AIQS_WEBSITE:main. Gửi lại link PR cho tôi.
```

Bấm ngày trên bài để mở liên kết riêng dạng `#news/<id>`. Giữ nguyên id khi sửa bài để liên kết đã chia sẻ và mục đã lưu tiếp tục hoạt động. Ngày chỉ dùng để hiển thị và sắp xếp. Bài lên web ngay sau khi merge và triển khai thành công.
