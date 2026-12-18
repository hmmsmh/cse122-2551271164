# Bài 03 – Trang giới thiệu Di sản Vịnh Hạ Long

Bài viết trên thẻ trắng bo góc, đặt trên nền chuyển sắc xanh biển; có hộp dẫn nhập (sapo), chữ cái đầu rơi và ảnh nổi bên phải. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex03/>

## Kỹ thuật chính

- Nền `linear-gradient(180deg, #7ec8e3, #0a5c8a)` phủ kín `min-height: 100vh`.
- Chữ cái đầu rơi bằng `::first-letter` kết hợp `float: left`.
- Hộp sapo nền `#0b3d5c`, chữ trắng in nghiêng.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.

## Cấu trúc thư mục

```text
ex03/
├── index.html
├── css/style.css
├── images/vinh-ha-long.jpg
├── images/ex03-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex03/` trên trình duyệt, hoặc mở `ex03/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy bài viết. Dưới 600px ảnh chiếm trọn một hàng.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Chữ cái đầu rơi (Drop Cap) của mỗi đoạn thân bài */
p.body-text::first-letter {
    float: left;
    font-size: 3rem;
    font-weight: bold;
    color: var(--color-navy);
    line-height: 0.85;
    padding: 0.1rem 0.4rem 0 0;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 03](images/ex03-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex03/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
