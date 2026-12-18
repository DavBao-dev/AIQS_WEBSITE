# AP · Cân bằng cung cầu

[File HTML minh họa](ap-supply-demand.html) · [Quy chuẩn](../ACADEMIC-STANDARDS.md)

**Mục tiêu** · Phân biệt dịch chuyển cầu với di chuyển dọc đường cung. Mở bản mẫu, chọn So với ban đầu và giữ b = 20. Tăng a từ 80 lên 95. Đường cầu tịnh tiến lên, E đi lên và sang phải trên đường cung cố định. Thử riêng b để thấy giá tăng nhưng lượng giảm.

**Phiếu tạo lại bằng prompt 02** · Bài minh họa AP, chưa gán buổi. Dùng mô hình tuyến tính giả định dưới đây làm nguồn. Hai đường giá theo lượng, không có thuế hoặc giá trần. Trục ngang Q là sản phẩm/ngày, trục đứng P là nghìn đồng/sản phẩm, mỗi trục từ 0 đến 100. Lượng được xem là liên tục.

$$P_D=a-0.75Q,\quad P_S=b+0.5Q$$

Đặt hai giá bằng nhau để tìm $Q^*=(a-b)/1.25$ rồi tính $P^*=b+0.5Q^*$. Điều chỉnh giá chặn a từ 60 đến 95 và b từ 5 đến 35, bước 1, mặc định 80 và 20. Miền này luôn có giao điểm dương trong hình. Chỉ vẽ phần có giá không âm. Dùng nét liền xanh cho cầu, nét đứt tím cho cung. Hiện đường dóng, giá, lượng và giải thích bằng tiếng Việt.

| a | b | Cách tính Q* | P* |
|---|---|---|---|
| 80 | 20 | 60 / 1,25 = 48 | 20 + 24 = 44 |
| 60 | 35 | 25 / 1,25 = 20 | 35 + 10 = 45 |
| 95 | 5 | 90 / 1,25 = 72 | 5 + 36 = 41 |
| 95 | 20 | 75 / 1,25 = 60 | 20 + 30 = 50 |

**Từ template sang AP** · Giữ khung, thao tác đọc tọa độ, nút reset và chế độ so sánh. Thay hàm tính độ dốc bằng nghiệm giao điểm, đổi trục và tooltip, thay tam giác bằng đường dóng. Kiểm tra giá ở cả hai đường tại E. Đừng mô tả tăng b là tăng cung. Ở cùng một giá, b cao hơn làm lượng cung thấp hơn.

Đây là bài tự dựng để thử template. Người phụ trách AP cần duyệt và chọn buổi trước khi đăng.
