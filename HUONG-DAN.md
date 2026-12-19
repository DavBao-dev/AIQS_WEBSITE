# Gửi tài liệu cho AIQS bằng AI

[Bộ tạo Interactive Theory](interactive-kit/README.md) · [HTML mẫu](interactive-kit/templates/interactive-template.html) · [6 prompt cho AI](interactive-kit/PROMPTS.md) · [Phiếu duyệt](interactive-kit/CHECKLIST.md)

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
- **Sau khi merge**, xem [kiểm thử và bản dự phòng GitHub Pages](https://github.com/DavBao-dev/AIQS_WEBSITE/actions/workflows/pages.yml). Mở [Kho học liệu](https://aiqs-portal.davidtuber710.workers.dev/#library) hoặc [Interactive Theory](https://aiqs-portal.davidtuber710.workers.dev/#theory) sau khi Ban Điều Hành xác nhận Cloudflare đã triển khai đúng commit.

## Prompt tạo nội dung

### Prompt nhờ AI chuẩn bị ảnh bìa

Thay phần trong ngoặc vuông và gửi kèm logo AIQS nếu muốn sử dụng logo.

> Thiết kế một ảnh bìa ngang 16∶9 cho [nhánh], Buổi [số], chủ đề [tên]. Dùng một hình ảnh chính thể hiện [khái niệm cụ thể]. Phong cách poster hình học, nền #F0F0F0, nét đen #141414, điểm nhấn xanh #8AF45F. Giữ chủ thể trong vùng giữa 80% khung. Không thêm chữ hoặc logo tự chế. Xuất PNG hoặc WebP dưới 5 MB. Tránh dùng hình, số liệu hoặc công thức chưa kiểm chứng.

### Tạo Interactive Theory với AI

Chọn **một quan hệ cần quan sát**. Ví dụ, khi thay đổi hệ số góc thì đường thẳng xoay thế nào. Gửi cho AI phần lý thuyết đã duyệt, định nghĩa biến, miền giá trị và vài trường hợp đã tính tay. Chỉ gửi tài liệu được phép chia sẻ.

### Prompt tạo mô phỏng

Điền [phiếu nội dung](interactive-kit/ACADEMIC-STANDARDS.md), tải [template](interactive-kit/templates/interactive-template.html) và gửi AI cùng [quy chuẩn giao diện](interactive-kit/DESIGN-SYSTEM.md). Làm theo [sáu prompt](interactive-kit/PROMPTS.md), kiểm tra trong [khung thử](interactive-kit/preview.html) rồi nộp [phiếu duyệt](interactive-kit/CHECKLIST.md). Xem [ví dụ AP](interactive-kit/examples/ap-supply-demand.md) và [ví dụ VOAI](interactive-kit/examples/voai-svm.md).

## Đăng và sửa tin trên News & Feeds

[Trang công khai](https://aiqs-portal.davidtuber710.workers.dev/#news) · [Tin nội bộ](https://aiqs-portal.davidtuber710.workers.dev/noi-bo) · [Cổng quản trị](https://aiqs-portal.davidtuber710.workers.dev/admin)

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

## Practice Lab

Học viên mở [Practice Lab](https://aiqs-portal.davidtuber710.workers.dev/#practice), chọn môn và bộ câu hỏi. Mỗi câu có giải thích sau khi trả lời. Có thể ôn lại câu sai hoặc làm lại toàn bộ. Tiến độ chỉ giữ trong tab hiện tại đến khi tải lại trang. Đáp án được gửi tới trình duyệt để tự học, không dùng để tổ chức thi.

BĐH mở [trang quản trị](https://aiqs-portal.davidtuber710.workers.dev/admin) → Practice Lab. Chọn nhánh và buổi, đặt tiêu đề, nhập từng câu với 4 phương án khác nhau, chọn đáp án đúng và giải thích lý do. Bấm “Thêm câu hỏi” để tiếp tục, sau đó “Đăng cho người đã đăng nhập”. Mỗi nhánh có một bộ cho mỗi buổi, tối đa 30 câu mỗi bộ. Dùng “Sửa” để bổ sung câu cho buổi đã đăng. Người học cần đăng nhập Google để mở Practice Lab, kể cả khi vào bằng đường dẫn trực tiếp. Các bộ Khởi động có sẵn trong cloud/warmups.mjs, độc lập với 16 buổi.

## Góc chia sẻ

Tại /admin, chọn **Góc chia sẻ** để đăng thông báo công khai từ đơn vị ngoài AIQS. Nhập tên, chuyên mục, đơn vị tổ chức, nội dung và liên kết HTTPS chính thức. Tải ảnh đại diện, thêm mô tả ảnh và hạn đăng ký nếu có. Chọn ít nhất một bậc học và một khu vực. Chọn cả hai nếu chương trình áp dụng cho cả hai. Kiểm tra thông tin với nguồn trước khi đăng.

Mở [Góc chia sẻ](https://aiqs-portal.davidtuber710.workers.dev/#news/share) để kiểm tra. Hai nhóm bộ lọc áp dụng đồng thời. Bài quá hạn vẫn được lưu trong thư viện và có nhãn đã hết hạn. Dùng Sửa hoặc Gỡ trong danh sách bài quản trị để cập nhật.

## Success Stories

Ban Điều Hành vào /admin → Success Stories, chọn nhánh, nhập tiêu đề, tên hiển thị hoặc bí danh, kết quả và câu chuyện. Có thể thêm ảnh và mô tả ảnh. Chỉ đăng thông tin và ảnh học viên đã đồng ý công khai. Chọn Đăng công khai rồi kiểm tra ở High School Phải “Cool” → Success Stories. Dùng Sửa hoặc Gỡ trong danh sách bài đăng để cập nhật.
