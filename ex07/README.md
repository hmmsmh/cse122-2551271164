# Bài 07 – Trang chương trình khuyến mãi dầu gội Double Rich

Thẻ khuyến mãi có dải tiêu đề đỏ, dải phụ hồng và phần thân hai cột ngăn bằng một vạch dọc. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex07/>

## Kỹ thuật chính

- CSS Grid `grid-template-columns: 1fr 1px 1fr`, cột giữa 1px làm vạch phân cách.
- Đặt từng khối vào ô lưới bằng `grid-column` và `grid-row`.
- Ảnh sản phẩm `float: right` trong cột.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.
- Ô vuông □ đầu mỗi mục do CSS vẽ bằng `::before`, nhờ vậy cùng cỡ và thẳng hàng trên mọi trình duyệt.

## Cấu trúc thư mục

```text
ex07/
├── index.html
├── css/style.css
├── images/DoubleRich.jpg
├── images/ex07-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex07/` trên trình duyệt, hoặc mở `ex07/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy thẻ khuyến mãi. Dưới 700px hai cột xếp chồng, vạch dọc thành vạch ngang.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Thân trang: 2 cột bằng nhau (1fr), ở giữa là một cột rộng 1px làm vạch kẻ */
.body {
    display: grid;
    grid-template-columns: 1fr 1px 1fr;
    gap: 22px;
    padding: 22px;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 07](images/ex07-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex07/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
