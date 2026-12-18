# Chuẩn chuyên môn và trực quan hóa

[Trang bắt đầu](README.md) · [Phiếu mẫu AP](examples/ap-supply-demand.md) · [Bài VOAI](examples/voai-svm.md)

## Phiếu gửi AI

Sao chép, điền và nhờ người phụ trách môn kiểm tra trước khi tạo file.

```text
Nhánh [AP/VOAI] · Buổi [01–16] · Tên [...]
Học xong, người học có thể giải thích [...]
Khái niệm và tài liệu đã duyệt [nguồn, chương/trang, đoạn được phép chia sẻ]
Biến điều khiển [ký hiệu, nghĩa, đơn vị, min, max, bước, mặc định]
Giữ cố định [...]
Cơ chế [công thức LaTeX hoặc thuật toán, thứ tự tính]
Đầu ra [trục, đơn vị, hình dạng, số hiển thị, quy tắc làm tròn]
Thao tác → hiện tượng → lý do [...]
Giả định và giới hạn [miền hợp lệ, trường hợp đặc biệt, dữ liệu giả lập]
Ca 1 mặc định [...] → [...] vì [...]
Ca 2 biên thấp [...] → [...] vì [...]
Ca 3 biên cao hoặc ngoại lệ [...] → [...] vì [...]
```

**Đạt** · “Giữ cung cố định, tăng cầu và chỉ ra vì sao cả giá lẫn lượng cân bằng tăng.” **Cần sửa** · “Hiểu rõ hơn về thị trường.” Người duyệt cần thấy được thao tác nào chứng minh mục tiêu.

## Chọn hình theo câu hỏi

| Môn | Khái niệm | Điều người học cần nhìn thấy |
|---|---|---|
| AP | Cung cầu | Dịch một đường và theo dõi giao điểm, phân biệt với di chuyển dọc đường |
| AP | Co giãn | So sánh phần trăm thay đổi giá và lượng theo cùng quy ước |
| AP | Thuế | Khoảng cách giá mua và giá bán, vùng tổn thất vô ích |
| AP | Thặng dư tiêu dùng | Diện tích dưới đường cầu và trên giá, giới hạn bởi lượng giao dịch |
| AP | Chi phí | Đồ thị MC, ATC, AVC, loại Q = 0 khi chia cho Q |
| VOAI | SVM | Đường f(x) = 0 trên 2D và độ cao f(x) trên 3D |
| VOAI | Gradient Descent | Đường cập nhật trên mặt mất mát, thử bước nhỏ và bước vượt quá |
| VOAI | K-Means | Tách bước gán cụm khỏi bước cập nhật tâm, xử lý cụm rỗng |
| VOAI | Mạng nơ-ron | Đầu vào, tổng có trọng số và kết quả sau hàm kích hoạt |
| VOAI | PCA | Hình chiếu lên trục và phương sai giữ lại khi xoay trục |

Chọn 2D khi cần đọc tọa độ, độ dốc, diện tích. Chỉ dùng 3D khi trục thứ ba có ý nghĩa và giải thích được. Ghi rõ thang đo tự điều chỉnh. Hoạt ảnh thuật toán cần cho dừng hoặc xem từng bước.

## Viết toán

Dùng ký hiệu ngắn trong câu. Đặt phương trình dài trên dòng riêng, nền trắng, vạch xanh, căn giữa. Giải nghĩa biến ngay gần công thức.

$$f(x)=\sum_{i=1}^{n}\alpha_i y_i K(x,x_i)+b$$

$$K(x,u)=\exp(-\gamma\lVert x-u\rVert^2)$$

Ở đây $x$ là điểm cần dự đoán, $x_i$ là mẫu huấn luyện, $n$ là số mẫu, $y_i$ là nhãn, $\alpha_i$ là hệ số học được và $b$ là độ chệch. Với RBF, $u$ là điểm mốc và $\gamma>0$ quy định mức suy giảm theo khoảng cách.

$$E_d=\frac{\%\Delta Q_d}{\%\Delta P}$$

Nêu rõ cách lấy phần trăm, quy ước dấu hay trị tuyệt đối, và không chia khi giá không đổi. $Q_d$ là lượng cầu, $P$ là giá.

$$CS=\frac{1}{2}(P_{\max}-P^*)Q^*$$

Công thức tam giác áp dụng cho cầu tuyến tính, giá đồng nhất và lượng giao dịch bằng lượng cầu tại giá đó. $P_{\max}$ là giá chặn trên trục giá. Thặng dư bằng đơn vị tiền trên cùng kỳ với lượng.

**Đóng gói.** Dấu đô la trong Markdown chỉ dùng cho tài liệu GitHub. Trong HTML, chuyển LaTeX sang MathML lúc tạo file. Người làm kỹ thuật có thể dùng KaTeX trong môi trường soạn bài riêng với `katex.renderToString(tex,{output:'mathml',displayMode:true,throwOnError:true})`. Dùng `displayMode:false` cho ký hiệu trong dòng. Giữ `annotation encoding="application/x-tex"` trong `semantics`. Với bậc đa thức thay đổi, tạo trước các công thức hợp lệ rồi chọn theo tham số. Không nạp KaTeX khi học viên mở bài. Không hiển thị mã thô hay ảnh chụp công thức.

## Kiểm chứng trước khi nộp

- Tính độc lập ít nhất ba trường hợp bằng tay, bảng tính hoặc lời giải gốc. Ghi bước tính và dung sai. Ví dụ hiển thị hai số lẻ thì sai số do làm tròn tối đa 0,005.
- Thử hai đầu từng biến, giá trị 0 nếu hợp lệ, mẫu số 0 và miền không có nghiệm. Giải thích trạng thái không xác định, không thay bằng số tùy ý.
- Với mô hình học máy, nêu nguồn dữ liệu, cách sinh mẫu và tập dùng để báo cáo. Không gán số liệu minh họa thành kết quả thực nghiệm.
- Nếu chỉ mô phỏng một phần thuật toán, nói rõ phần bỏ qua và ảnh hưởng. Không biến thí nghiệm thành quiz hoặc chấm điểm người học.
