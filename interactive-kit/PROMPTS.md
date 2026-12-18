# Sáu prompt cho người soạn bài

[Trang bắt đầu](README.md) · [Phiếu nội dung](ACADEMIC-STANDARDS.md) · [Mẫu HTML](templates/interactive-template.html) · [Checklist](CHECKLIST.md)

Thay các ô trong ngoặc vuông. Khi mở chat mới, gửi lại đúng file mới nhất cùng tài liệu được nêu trong prompt. Nếu AI không thấy tệp, dừng và đính kèm lại. Không gửi tài khoản, khóa truy cập hay thông tin học viên.

## 01 · Chốt ý tưởng

```text
Bạn là người thiết kế bài học AIQS. Đọc phiếu [dán phiếu đã điền] và nguồn [đính kèm].
Nếu thiếu căn cứ, hãy hỏi rõ trước khi làm. Chưa viết mã.
Hãy đề xuất một thí nghiệm cho một khái niệm. Viết theo chuỗi
thao tác → hình thay đổi → người học rút ra điều gì → lý do.
Chọn 2D, 3D hoặc hoạt ảnh và giải thích từng trục, biến, đơn vị.
Nêu trạng thái ban đầu, điều giữ cố định, giới hạn mô hình và lỗi dễ hiểu nhầm.
Tính lại ba ca trong phiếu bằng phương pháp độc lập, báo mọi mâu thuẫn.
Không tạo quiz, không thêm số liệu thiếu nguồn.
```

## 02 · Tạo file

```text
Tạo Interactive Theory tiếng Việt cho AIQS, [nhánh], Buổi [số], [tên].
Dùng phiếu và phương án đã duyệt [dán]. Đọc DESIGN-SYSTEM.md và
interactive-template.html đính kèm. Nếu thiếu file, công thức hoặc miền biến thì hỏi tôi.
Giữ logo, header, Đặt lại, bố cục, màu, font, focus và responsive của mẫu.
Thay toàn bộ nội dung bài cũ, kể cả title, chú giải, tooltip và aria-label.
Dùng calculate() tính từ dữ liệu thật của mô hình, draw() vẽ, updateExplanation()
giải thích, reset() phục hồi tất cả. Tính lại ngay khi kéo. Bỏ điều khiển không liên quan.
Mỗi biểu diễn có nhãn và đơn vị. Phân biệt nhóm bằng cả hình dạng hoặc nét.
Đóng gói toán bằng MathML có chú thích LaTeX gốc. Không dùng ảnh công thức.
Một HTML UTF-8 dưới 2 MB, cả CSS, JS, SVG hoặc Canvas nội tuyến.
Chạy offline trong iframe sandbox="allow-scripts". Không CDN, import, gọi mạng,
lưu trữ, theo dõi, form gửi đi, truy cập trang cha, quiz hay chấm điểm.
Hỗ trợ 320 px, chạm và bàn phím. Chỉ dùng WebGL nếu thật sự cần.
Đối chiếu [ba ca kiểm chứng]. Nêu rõ phần chưa chạy thử.
Xuất [ten-bai.html]. Nếu không đính kèm được, trả toàn bộ mã trong một khối.
```

## 03 · Sửa công thức

```text
Đọc [HTML hiện tại] và [công thức LaTeX đã duyệt]. Liệt kê chỗ khác nhau.
Giữ nguyên thuật toán và bố cục. Nếu toán trong code mâu thuẫn nguồn, dừng và báo tôi.
Dùng KaTeX ở bước biên soạn để xuất MathML, hoặc viết MathML tương đương,
giữ annotation application/x-tex. Không tải thư viện khi chạy.
Đặt ký hiệu ngắn trong câu, phân số và tổng dài ở khối riêng căn giữa.
Kiểm tra mọi trạng thái động, chỉ số, dấu âm, ngoặc, dấu tiếng Việt và chiều rộng 320 px.
Bổ sung định nghĩa biến từ nguồn. Trả lại file HTML đầy đủ, nêu công thức đã sửa.
```

## 04 · Rà giao diện

```text
So sánh [file HTML] với DESIGN-SYSTEM.md, template và [ảnh lỗi nếu có].
Giữ nguyên công thức và dữ liệu. Kiểm tra logo, khoảng cách, độ tương phản,
trục, legend, trạng thái chọn, tooltip, reset, focus, cảm ứng và giảm chuyển động.
Kiểm tra ở 320, 390, 768, 1024 và 1440 px. Không để nhãn đè hình.
Ưu tiên sửa [vấn đề cụ thể]. Không thêm thẻ trang trí hoặc hiệu ứng thừa.
Gửi lại HTML độc lập và bảng trước/sau. Phân biệt kiểm tra thực tế với nhận định từ mã.
```

## 05 · Phản biện chuyên môn

```text
Đóng vai người duyệt [AP/VOAI]. Đọc phiếu, nguồn đã duyệt và [file HTML].
Chưa sửa mã. Tự tính các ca [đầu vào] trước khi đối chiếu đáp số của tác giả.
So sánh biểu thức, thuật toán, số liệu, hình và lời giải thích ở cùng trạng thái.
Tìm lỗi dấu, đơn vị, làm tròn, chia 0, miền biến và cách diễn giải quá mức.
Với ML, phân biệt tập huấn luyện và tập kiểm thử. Nêu giới hạn mô phỏng.
Trả bảng đầu vào | cách tính | kỳ vọng | quan sát | sai lệch | mức độ.
Không suy đoán kết quả chưa quan sát. Đề xuất cách sửa và ca kiểm chứng lại.
```

## 06 · Kiểm tra kỹ thuật

```text
Kiểm tra [HTML] theo CHECKLIST.md. Không tự đăng bài.
Đo số byte, kiểm tra tài nguyên nhúng, mã gọi mạng, lưu trữ, trang cha và giấy phép.
Chạy file ngoại tuyến và trong iframe sandbox="allow-scripts" có CSP như AIQS.
Thử năm kích thước, đổi tab, min/max, reset, chạm, bàn phím, giảm chuyển động,
đổi kích thước, công thức và lỗi console. Đo FPS khi kéo nếu có thể.
Với repo, chạy node test.mjs và node build.mjs. Không sửa workflow.
Báo Đạt / Lỗi / Chưa chạy cho từng mục, ghi bằng chứng và cách tái hiện.
Nếu cần sửa, chỉ sửa [lỗi được giao], giữ số liệu đã duyệt rồi kiểm tra lại.
Trả file hoàn chỉnh và danh sách việc người thật cần xác nhận.
```

**Ví dụ phản hồi cho AI** · “Ở chiều rộng 320 px, chọn RBF rồi bật Độ tương đồng. Công thức bị cắt bên phải. Hãy giữ nguyên giá trị K và chỉ sửa cách xuống dòng trong khối công thức.”

## Thử quy trình với bài cung cầu

Dùng [phiếu AP](examples/ap-supply-demand.md) cho prompt 01. Đầu ra cần chỉ rõ khi tăng a, giao điểm đi lên và sang phải. Với prompt 02, chỉ gửi phiếu, template độ dốc và quy chuẩn. Không gửi lời giải HTML để AI phải dựng lại cơ chế. Dùng prompt 03 kiểm tra phân số lượng cân bằng, 04 kiểm tra nét phân biệt cung và cầu, 05 đối chiếu bảng tính tay và 06 thử khung nhúng. Cuối cùng, mở [bản tham chiếu](examples/ap-supply-demand.html) để so hành vi. Hai bản có thể khác cách viết mã nhưng phải cho cùng giao điểm.
