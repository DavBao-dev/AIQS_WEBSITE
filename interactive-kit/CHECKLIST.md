# Phiếu duyệt Interactive Theory

Sao chép vào PR hoặc phiếu gửi BĐH. Điểm này chỉ dùng khi duyệt nội bộ.

**Bài / nhánh / buổi** … · **Phiên bản hoặc commit** … · **Tác giả** …<br>
**Nguồn đã duyệt** … · **Người duyệt môn** … · **Người duyệt giao diện** … · **Ngày** …

## 1. Lỗi chặn xuất bản

Chỉ đánh dấu khi đã kiểm tra. Một mục lỗi hoặc chưa kiểm tra thì giữ bài ở trạng thái **Cần sửa** cho đến khi đủ bằng chứng.

- [ ] Lý thuyết, công thức và thuật toán đúng với tài liệu đã duyệt.
- [ ] Hình, số và giải thích đồng bộ khi thay đổi mọi biến.
- [ ] Toán hiển thị đầy đủ, không hiện LaTeX thô. Nếu không cần toán, ghi lý do.
- [ ] Một file HTML UTF-8 tối đa 2.097.152 byte. Chạy offline và trong khung AIQS.
- [ ] Không vỡ bố cục, mất nút hay mất nội dung ở 320 px.
- [ ] Không có quiz, chấm điểm hoặc theo dõi học viên.
- [ ] Không gọi mạng, đọc trang cha, dùng lưu trữ, nhúng mã hoặc dữ liệu không được phép.

## 2. Kết quả cần ghi

| Đầu vào | Tính độc lập và đơn vị | Quan sát thực tế | Sai lệch / đạt |
|---|---|---|---|
| Mặc định | | | |
| Biên thấp | | | |
| Biên cao hoặc ngoại lệ | | | |

- [ ] Thử từng biến ở min, max, bước đầu và cuối, 0 nếu có. Không xuất hiện NaN hoặc Infinity.
- [ ] Trên Chrome hoặc Edge mở file đã tải khi offline. Kiểm tra thêm trong khung nhúng bằng [trang thử](preview.html) tải về cùng máy. Dùng file đáng tin cậy đã rà mã.
- [ ] Thử các chiều rộng 320, 390, 768, 1024, 1440 px. Ghi thiết bị, trình duyệt, kích thước và ảnh lỗi. Chuyển dọc/ngang, không mất nét hoặc lệch điểm chạm.
- [ ] Dùng chuột, chạm, Tab, Enter, Space và phím mũi tên. Kiểm tra focus, nhãn và chú giải khi không phân biệt được màu.
- [ ] Chuyển chế độ, chọn điểm, đổi tham số rồi Đặt lại. So với lúc mới mở.
- [ ] Bật giảm chuyển động. Trong DevTools → Performance, ghi 5 giây kéo liên tục, kiểm tra Frames, mục tiêu ≥30 FPS. Ghi kết quả thực đo. Console không có lỗi, Network không có yêu cầu ngoài.
- [ ] Kiểm tra phiên bản cuối sau khi AI sửa. Với PR, chạy `node test.mjs` và `node build.mjs`.

## 3. Rubric nội bộ

Mỗi tiêu chí ngăn bởi dấu · có giá trị **5 điểm**. Cho 5 nếu đạt đầy đủ, 3 nếu có lỗi nhỏ đã mô tả, 0 nếu sai hoặc thiếu bằng chứng. Bài không dùng phương trình được duyệt theo ký hiệu, nhãn và khả năng đọc. Dùng kết quả cuối sau khi thử lại.

| Nhóm | Tiêu chí | Điểm |
|---|---|---|
| Chuyên môn | Định nghĩa · công thức · đơn vị · thuật toán · ba ca đúng · giả định | …/30 |
| Trực quan | Một mục tiêu · trục rõ · phân biệt nhóm · thấy nguyên nhân và kết quả · giải thích động | …/25 |
| Nhận diện | Logo và bố cục · bảng màu · typography và khoảng cách | …/15 |
| Tương tác | Điều khiển có phản hồi · reset · bàn phím và cảm ứng | …/15 |
| Trình bày toán | Công thức và ký hiệu dễ đọc ở mọi kích thước | …/5 |
| Kỹ thuật | Offline, sandbox và dung lượng · responsive và hiệu năng | …/10 |

**Đạt** khi tổng ≥85/100, chuyên môn ≥27/30, toàn bộ mục bắt buộc đã kiểm tra và không có lỗi chặn. Còn lại **Cần sửa**. Người duyệt xác nhận kết quả, BĐH quyết định đăng.

**Tổng** …/100 · **Trạng thái** … · **BĐH** …<br>
**Thao tác tái hiện → kỳ vọng → thực tế → người sửa → kết quả thử lại** …<br>
**Link sau khi đăng / phiên bản có thể khôi phục** …
