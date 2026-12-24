# VOAI · Đọc bản mẫu Kernel trong SVM

[HTML gốc của bài SVM](https://github.com/DavBao-dev/AIQS_WEBSITE/blob/5b3d416a0093e339234f5253dd172b974c34dc41/materials/VOAI/01/svm-kernel.html) · [Rubric](../CHECKLIST.md)

**Mục tiêu** · Quan sát vì sao hai vòng điểm không thể tách hoàn toàn bằng đường thẳng, nhưng ranh giới cong có thể tách được bộ mẫu này.

1. Chọn Hai vòng → 2D → Linear. Giữ C = 1. Quan sát đường trắng và đếm số điểm sai phía.
2. Chọn RBF → 3D. Chiều cao là điểm quyết định $f(x)$, đường trắng là $f(x)=0$. Đây là đồ thị hàm trên hai tọa độ, không phải toàn bộ không gian đặc trưng.
3. Chọn Độ tương đồng. Chạm một điểm mốc u rồi tăng γ. Đỉnh hẹp lại. Đổi lại Phân loại để xem tổng ảnh hưởng của các vector hỗ trợ.

**Nguồn và giới hạn** · File gốc sinh 48 điểm theo hạt giống cố định cho mỗi bộ. SVM tối ưu từng cặp hệ số tới ngưỡng dừng hoặc giới hạn vòng lặp. Kết quả đúng trên tập huấn luyện không đo khả năng tổng quát hóa. Mỗi lần đổi hình, tỉ lệ chiều cao có thể đổi.

**Ba phép kiểm độc lập** · Với $x=(1,0)$ và $u=(0,1)$, tích vô hướng bằng 0 và bình phương khoảng cách bằng 2.

| Kernel | Tính tay | Kỳ vọng |
|---|---|---|
| Linear | 1 × 0 + 0 × 1 | 0 |
| Poly bậc 2 | (1 + 0)² | 1 |
| RBF với γ = 1 | exp(−2) | 0,135335… |

Đây là ca kiểm hàm K, không yêu cầu chọn được hai tọa độ chính xác trên hình. Kiểm tra thêm RBF tại mốc luôn bằng 1. Khi Đặt lại, Hai vòng và RBF cho 48/48, 21 vector hỗ trợ. Đổi sang Linear cho 31/48. Các số này chỉ là mốc hồi quy của file đã phát hành.

**Review theo checklist** · Bản gốc dùng logo, màu, biểu đồ 2D/3D, chú giải hình dạng, MathML và nút Đặt lại. Khi áp dụng chuẩn mới, lưu ý nút nhỏ nhất còn 11 px ở màn rất hẹp, phím cách đổi mốc nhưng chưa thay thế toàn bộ tooltip khi rê chuột, và reset chưa đóng phần lý thuyết. Ghi các điểm này vào review, không sao chép chúng sang bài mới. Không dùng điểm thi đua hoặc kết quả huấn luyện để chấm học viên.

## Biên bản rà soát kỹ thuật

| Nhóm | Kết quả kiểm tra |
|---|---|
| Chuyên môn | Ba phép kiểm K khớp trong sai số 10⁻⁹. Chạy lại tính đúng 31/48 với Linear và 48/48 với RBF, 21 vector hỗ trợ ở mặc định RBF. Cần người phụ trách môn ký duyệt. |
| Trực quan | Phân biệt hàm quyết định và độ tương đồng, có thể so sánh 2D với 3D. |
| Nhận diện | Đúng bảng màu và logo. Cần rà chữ nhỏ dưới 365 px. |
| Tương tác | Đổi kernel, góc nhìn và mốc được. Cần hoàn thiện thao tác bàn phím và reset như ghi chú trên. |
| Toán | Có MathML kèm LaTeX và khối tổng riêng. |
| Kỹ thuật | Không tràn ngang trong khung 320, 390, 768, 1024, 1440 px. Chưa đo FPS và chưa thử thiết bị cảm ứng thật. |

**Trạng thái theo chuẩn mới · Cần sửa**. Chưa chốt điểm khi thiếu bằng chứng. Bản đang phát hành được giữ nguyên.
