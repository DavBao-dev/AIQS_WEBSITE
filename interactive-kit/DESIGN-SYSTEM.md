# Giao diện Interactive Theory

[Trang bắt đầu](README.md) · [HTML mẫu](templates/interactive-template.html) · [Logo sói](assets/aiqs-wolf.svg)

Giữ phần nhận diện, cách điều khiển và thứ tự đọc. Chọn hình vẽ theo mục tiêu bài. Học viên cần nhìn thấy ngay **biến nào kéo được, hình nào thay đổi và vì sao**.

## Màu

![Tám màu chuẩn và mã HEX](assets/color-palette.svg)

| Biến CSS gợi ý | Màu | Dùng ở đâu |
|---|---|---|
| `--lime` | `#8AF45F` | Nút chọn, thanh kéo, nhóm dữ liệu chính, nền công thức kèm chữ đen |
| `--ink` | `#141414` | Chữ chính, viền, bóng cứng |
| `--paper` | `#F0F0F0` | Nền trang |
| `--panel` | `#FFFFFF` | Điều khiển, phương trình dài |
| `--graph` | `#151516` | Vùng vẽ tối |
| `--violet` | `#B199FF` | Nhóm dữ liệu thứ hai trên nền tối |
| `--focus` | `#547BFF` | Vòng focus bàn phím 3 px, cách phần tử 3 px |
| `--secondary` | `#636363` | Ghi chú trên nền sáng |

Tối đa ba màu dữ liệu chính, trừ thang liên tục có chú giải. Dùng thêm nét đứt, ký hiệu hoặc hình dạng. Ví dụ đường cầu xanh liền, đường cung tím đứt. Tránh chữ trắng trên xanh lá, chữ tím trên trắng và chỉ dùng màu để phân lớp. Chỉ dùng chuyển sắc cho thang dữ liệu, ánh sáng hay chiều sâu. Tránh neon, kính mờ và hình trang trí che biểu đồ.

## Chữ

Website chính dùng **Space Grotesk Variable** 500–700. File nhúng chạy độc lập, không kế thừa font trang mẹ. Dùng các font sau giống SVM, không tải Google Fonts.

| Thành phần | Font và dự phòng | Cỡ / độ đậm |
|---|---|---|
| Tiêu đề | Arial, sans-serif | 27–48 px / 700, giảm đến 22 px ở màn nhỏ |
| Nhãn nhóm | Arial, sans-serif | 16–18 px / 700 |
| Giải thích | Arial, sans-serif | 16 px / 400, cách dòng 1,5–1,65 |
| Nút và tab | Arial, sans-serif | 13–14 px / 700 |
| Chú giải và trục | Arial, sans-serif hoặc monospace cho số | 12–14 px / 400 |
| Giá trị biến | Consolas, Courier New, monospace | 14–16 px / 700 |
| Kết quả | Consolas, Courier New, monospace | 20–24 px / 700 |
| Phương trình riêng | Cambria Math, STIX Two Math, math | 17–24 px, co đến 16 px khi cần |

Kiểm tra chữ ă, â, ê, ô, ơ, ư, đ cùng dấu. Chỉ làm tròn số khi hiển thị, dùng dấu phẩy thập phân và dấu chấm phẩy ngăn tọa độ.

## Bố cục

![Khung tham chiếu](assets/layout-reference.svg)

1. **Đầu bài** dùng đúng SVG sói nhúng từ template, nhãn AIQS / AP hoặc VOAI · INTERACTIVE THEORY, tên khái niệm và nút Đặt lại. Không tự vẽ lại logo. Không gán số buổi trong template khi chưa phân lịch.
2. **Vùng vẽ** bên trái, chiếm khoảng 65–75% khi đủ chỗ. Trên cùng đặt chế độ xem, giữa là hình chính, dưới có chú giải và một câu hướng dẫn. Không buộc mọi bài có 3D, nhiều dataset hoặc nút phát.
3. **Bảng điều khiển** bên phải, rộng 307–355 px trên desktop, có thể giảm còn 289 px ở màn vừa. Sắp theo thứ tự chọn dữ liệu, chỉnh biến, tùy chọn quan sát, kết quả. Mỗi thanh trượt có nhãn, giá trị hiện tại, hai đầu và đơn vị nếu có.
4. **Dưới hình** đặt công thức chính khi cần, một câu giải thích động và lý thuyết mở rộng bằng `details`. Cho phép xuống dòng khi màn nhỏ.

Khung tối đa 1440 px. Viền đen 2 px, góc khối 16–18 px, góc nút 7–10 px, bóng đen cứng 3–4 px. Dùng nhịp 4, 8, 12, 16, 20, 24, 32 px. Từ 830 px trở xuống xếp hình trên, điều khiển dưới. Từ 530 px trở xuống dùng một cột điều khiển. Ở 320 px không cuộn ngang toàn trang. Khi công thức quá dài, tách thành các bước hoặc cho cuộn riêng trong khối.

## Phản hồi

| Thao tác | Tiêu chuẩn |
|---|---|
| Rê và nhấn nút | Đổi nền 150–200 ms, nhấn dịch xuống 2 px |
| Đổi tab | 180–250 ms, có trạng thái chọn và `aria-pressed` |
| Chuyển 2D/3D | 400–600 ms, giữ tham số, quay lại đúng góc trước |
| Kéo thanh | Xử lý sự kiện input, hình, số và giải thích dùng chung kết quả |
| Đọc tọa độ | Hover hoặc chạm, có cách tương đương bằng bàn phím, tooltip nằm trong hình |
| Đặt lại | Phục hồi dữ liệu, góc nhìn, giá trị, chế độ, đánh dấu và ẩn tooltip |

Nút dùng được bằng Tab, Enter hoặc Space. Có focus rõ và nhãn cho biểu tượng. Vùng vẽ không giữ cuộn dọc trên điện thoại nếu không cần xoay. Tắt chuyển động không thiết yếu khi `prefers-reduced-motion: reduce`, kể cả hoạt ảnh do JavaScript điều khiển. Mục tiêu tối thiểu 30 FPS khi kéo liên tục.

**Đạt** khi đổi γ thì vùng ảnh hưởng thực sự co lại và số liệu được tính lại. **Cần sửa** nếu chỉ đổi màu nút hoặc mô hình tự xoay liên tục làm người học khó so sánh.
