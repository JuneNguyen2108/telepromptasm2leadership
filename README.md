# Teleprompter: Beyond the Leader

Nhắc lời khi quay video thuyết trình. 17 đoạn, chạy bằng trình duyệt trên laptop, máy tính bảng hoặc điện thoại, không cần cài gì.

## Mở

- **Trên máy tính:** tải repo về (Code → Download ZIP), giải nén, mở `index.html`.
- **Trên điện thoại:** bật GitHub Pages một lần: Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save. Đợi khoảng 1 phút rồi mở `https://junenguyen2108.github.io/telepromptasm2leadership/`. Mở một lần khi có mạng thì ra ngoài trời không mạng vẫn dùng được.

## Dùng khi quay

1. Chọn tên mình: chỉ còn các đoạn mình có lời, câu của người khác mờ đi để biết lúc nào tới lượt.
2. Chọn đoạn, bấm **▶ Chạy** (đếm 3-2-1). Chữ đang đọc được tô vàng.
3. Đặt chỗ vạch đỏ sát ống kính, mắt sẽ gần như nhìn thẳng máy.
4. Quay mỗi click một take thì đổi sang **Từng click** (nút `Tự chạy` hoặc phím `C`).

| Phím | Việc |
|---|---|
| Space | chạy / dừng |
| ← → | lùi / tới một click |
| ↑ ↓ | nhanh / chậm (mặc định 140 từ/phút) |
| + − | cỡ chữ |
| R | về đầu đoạn |
| M | lật gương (cho kính nhắc chữ) |
| F / H | toàn màn hình / ẩn nút |
| Esc | về danh sách |

Nhãn trên đầu cho biết đứng đâu: `Ô 1 · tay TRÁI`, `Ô 3 · tay PHẢI` hoặc `NGOÀI TRỜI`. Ô vàng `✋` là chỗ làm động tác AR.

## Sửa lời

Lời nằm trong `script.js`. Sửa câu trong phần `"t"`, lưu lại rồi tải lại trang. `"m"` là vị trí nhắc tay, tính theo số thứ tự chữ trong câu, nên nếu thêm hoặc bớt chữ thì chỉnh lại số đó.

`script.js` không tự đồng bộ với file kịch bản `.docx` và slide: sửa lời ở đây thì nhớ sửa cả bên kia.
