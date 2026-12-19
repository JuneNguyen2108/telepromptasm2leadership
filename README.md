# Teleprompter: Beyond the Leader

Nhắc lời khi quay video thuyết trình. 17 đoạn, chạy bằng trình duyệt trên laptop, máy tính bảng hoặc điện thoại, không cần cài gì.

## Mở

- **Trên máy tính:** tải repo về (Code → Download ZIP), giải nén, mở `index.html`.
- **Trên điện thoại:** mở `https://junenguyen2108.github.io/telepromptasm2leadership/`. Mở một lần khi có mạng thì không có mạng vẫn dùng được.

## Dùng khi quay

1. Chọn tên mình: chỉ còn các đoạn mình có lời. Mỗi người nói trọn phần của mình, chỉ giao lượt ở chỗ hết phần.
2. Chọn đoạn, bấm **▶ Chạy** (đếm 3-2-1). Chữ đang đọc được tô vàng.
3. Đặt chỗ vạch đỏ sát ống kính, mắt sẽ gần như nhìn thẳng máy.
4. Quay mỗi click một take thì đổi sang **Từng click** (nút `Tự chạy` hoặc phím `C`).
5. **Theo buổi quay** (ở màn hình đầu): gom sẵn thứ tự quay, gồm phông trắng theo từng người và thu tiếng.
6. **📋 Cách quay** (phím `I`): sơ đồ đứng ô nào, chỉ vào đâu, tay làm gì.
7. **Checklist** ở màn hình đầu: tick rồi vẫn giữ sau khi tải lại.

| Phím | Việc |
|---|---|
| Space | chạy / dừng |
| ← → | lùi / tới một click |
| ↑ ↓ | nhanh / chậm (mặc định 140 từ/phút) |
| + − | cỡ chữ |
| I | xem cách quay |
| R | về đầu đoạn |
| M | lật gương (cho kính nhắc chữ) |
| F / H | toàn màn hình / ẩn nút |
| Esc | về danh sách |

Nhãn trên đầu cho biết đứng đâu: `Ô 1 · tay TRÁI`, `Ô 3 · tay PHẢI` hoặc `CẢ 3 xếp dọc` (câu kết). Ô vàng `✋` là chỗ nhắc nhịp: đọc chậm, ngừng, cúi chào.

Phần AR đang tạm bỏ khỏi kịch bản, sẽ quyết định chèn ở đâu sau.

## Sửa lời

Lời nằm trong `script.js`. Sửa câu trong phần `"t"`, lưu lại rồi tải lại trang. `"m"` là vị trí nhắc tay, tính theo số thứ tự chữ trong câu, nên nếu thêm hoặc bớt chữ thì chỉnh lại số đó.

`script.js` không tự đồng bộ với file kịch bản `.docx` và slide: sửa lời ở đây thì nhớ sửa cả bên kia.
