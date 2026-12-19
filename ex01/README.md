# Bài 01 – Trang thơ “Bốn mùa”

Trang trình bày bài thơ Bốn mùa: tiêu đề trên dải nền hồng, ba khổ thơ in nghiêng và hai đường kẻ ngang, đặt trong khung nền vàng nhạt rộng 640px. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex01/>

## Kỹ thuật chính

- Thẻ ngữ nghĩa `<main>`, `<article>`, `<h1>`, `<p>`; `<br>` ngắt dòng thơ, `<hr>` ngăn khổ.
- Khung `.khung-tho` rộng 640px, căn giữa màn hình bằng Flexbox trên `<body>`; ba khổ thơ dùng lớp `kho xanh` và `kho do` như bảng thông số của đề.
- Đường kẻ `<hr>` rộng 55% màu `#0033CC`.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.

## Cấu trúc thư mục

```text
ex01/
├── index.html
├── css/style.css
├── images/ex01-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex01/` trên trình duyệt, hoặc mở `ex01/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy bài thơ. Thu hẹp cửa sổ dưới 600px: lề và cỡ chữ thu lại, đường kẻ dài hơn.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Đường ngăn khổ: nét xanh, rộng 55%, tự căn giữa nhờ margin auto */
.khung-tho hr {
    width: 55%;
    margin: 20px auto;
    border: 0;
    border-top: 1px solid var(--color-blue);
}
```

## Ảnh chụp giao diện

![Giao diện Bài 01](images/ex01-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex01/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
