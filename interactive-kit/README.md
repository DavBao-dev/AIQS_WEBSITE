# AIQS · Tạo bài Interactive Theory

Dành cho người soạn bài AP Microeconomics và VOAI. **Bạn phụ trách kiến thức và kết quả mong đợi. AI dựng mô phỏng. Người duyệt kiểm tra lại trước khi đăng.**

![Sơ đồ bố cục minh họa](assets/layout-reference.svg)

## Tải về để thực hành

Trên GitHub, mở từng liên kết và chọn **Download raw file**. Nếu trình duyệt chỉ hiện mã, dùng Ctrl+S và giữ đuôi .html.

- [Mẫu độ dốc](templates/interactive-template.html) dùng để nhân bản. Mặc định m = 1, b = 0 cho Δy = 2. Thử m = −3, b = −4 cho Δy = −6 và m = 3, b = 4 cho Δy = 6.
- [Bản cung cầu](examples/ap-supply-demand.html) minh họa cách thay mô hình trong cùng khung.
- [Trang thử khung](preview.html) dùng để duyệt file trước khi đăng. Tải về, mở trên máy rồi chọn bài đã rà mã. Chỉ đăng file bài học, không đăng trang thử.

## Bắt đầu với một bài mẫu

1. Mở [file mẫu độ dốc](templates/interactive-template.html) trên GitHub, chọn **Download raw file**, mở file bằng trình duyệt. Kéo m qua 0, bật **So với ban đầu** rồi **Đặt lại**. Giữ một bản gốc và đổi tên bản sao theo bài mới.
2. Điền [phiếu nội dung](ACADEMIC-STANDARDS.md). Tính tay ít nhất ba trường hợp trước khi nhờ AI viết mã. Chỉ gửi tài liệu được phép chia sẻ.
3. Đính kèm bản sao HTML, [quy chuẩn giao diện](DESIGN-SYSTEM.md) và phiếu đã điền. Nếu AI không mở được link GitHub, tải file hoặc dán nội dung. Dùng [prompt 01 và 02](PROMPTS.md) lần lượt để chốt ý tưởng và tạo bài.
4. Nếu AI chỉ trả mã, sao chép từ `<!doctype html>` đến `</html>`, lưu UTF-8 với đuôi `.html`. Đừng sao chép hàng dấu rào Markdown. Kiểm tra tên file không kết thúc bằng `.txt`.
5. Mở bản mới, dùng prompt 03–06 để rà công thức, thiết kế, kiến thức và lỗi. Tắt mạng rồi mở lại **file đã tải**. Đối chiếu số với phiếu gốc. Gặp lỗi thì gửi AI thao tác, kết quả mong đợi, ảnh và phiên bản file hiện tại.
6. Điền [phiếu duyệt](CHECKLIST.md), chuyển người duyệt chuyên môn và giao diện. BĐH chốt bản cuối. Một người có thể kiêm nhiều vai trò duyệt.

| Muốn xem | Tài liệu |
|---|---|
| Cách dùng 3D và chuyển về 2D | [Phân tích Kernel SVM](examples/voai-svm.md) · [HTML gốc](https://github.com/DavBao-dev/AIQS_WEBSITE/blob/5b3d416a0093e339234f5253dd172b974c34dc41/materials/VOAI/01/svm-kernel.html) |
| Cách đổi template sang môn khác | [Phiếu cung cầu](examples/ap-supply-demand.md) · [Tải mã bài AP](examples/ap-supply-demand.html) |

## Nộp đúng một bản cho mỗi buổi

**Qua GitHub.** [Fork repo](https://github.com/DavBao-dev/AIQS_WEBSITE/fork), đồng bộ main, tạo nhánh mới. Đặt file cạnh `session.json` tại `materials/<AP hoặc VOAI>/<01–16>/`. Tên file chỉ dùng chữ Latin không dấu, số, gạch ngang hoặc gạch dưới. Ví dụ phần cần thêm vào JSON của buổi được giao:

```json
{
  "visual": {
    "title": "Cân bằng cung cầu",
    "file": "cung-cau.html"
  }
}
```

Nếu đã có `library`, giữ nguyên. Nếu đã có `visual`, trao đổi với BĐH trước khi thay. Xem [hướng dẫn gửi PR](../HUONG-DAN.md). Ghi nhánh, buổi, mục tiêu, ba ca kiểm chứng và kết quả review trong PR về `DavBao-dev/AIQS_WEBSITE:main`. Chỉ BĐH duyệt merge. Không đẩy dữ liệu nội bộ lên fork công khai.

**Qua cổng quản trị.** Gửi HTML kèm phiếu duyệt cho BĐH. BĐH vào [quản trị](https://aiqs-portal.davidtuber710.workers.dev/admin) → Interactive Theory → chọn nhánh, buổi → điền tiêu đề → chọn HTML → đăng công khai. Bản trên cổng được ưu tiên nếu trùng GitHub. Gỡ nó sẽ hiện lại bản GitHub nếu có. Tránh duy trì hai phiên bản cùng lúc.

**Sau khi đăng**, mở [Interactive Theory](https://aiqs-portal.davidtuber710.workers.dev/#theory) trong cửa sổ chưa đăng nhập, chọn đúng nhánh và buổi, thử slider và reset. Nếu sai, BĐH khôi phục bản đã duyệt qua cùng kênh. Thư mục này chỉ chứa ví dụ, không tự tạo buổi học.

## Khi không biết bắt đầu từ đâu

- **Chỉ thấy chữ công thức** → dùng prompt 03, kiểm tra có MathML thật và mở lại khi offline.
- **Có khung nhưng đồ thị trắng** → dùng prompt 06. Kiểm tra kích thước canvas khi tab vừa hiện, lỗi JavaScript và tài nguyên bị chặn.
- **Đã merge mà chưa thấy bài** → kiểm tra GitHub Actions, nhánh và số buổi, tiếp đó kiểm tra bản trên cổng có đang che bản GitHub không.
- **File vượt 2 MB** → bỏ ảnh nền, font và thư viện thừa. Dùng SVG hoặc Canvas để vẽ hình. Giữ công thức dưới dạng MathML.
