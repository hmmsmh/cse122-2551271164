# Bài 04 – Trang giới thiệu thành phố Đà Nẵng

Bài viết có tiêu đề hai dòng in hoa, ảnh toàn cảnh, chữ cái đầu rơi màu đỏ và thanh tiêu đề phụ căn phải. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex04/>

## Kỹ thuật chính

- Tiêu đề hai dòng nhờ `<span>` đặt `display: block`, `text-transform: uppercase`.
- Ảnh `object-fit: cover` với `max-height: 280px` nên không bị méo.
- Chữ cái đầu rơi bằng `p::first-letter`, giới hạn trong bài viết (`.article p::first-letter`).
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.
- Rê chuột vào ảnh: ảnh phóng nhẹ bằng `transform: scale(1.02)`; khi máy ở chế độ tối, bài viết nằm trên một tờ giấy trắng.

## Cấu trúc thư mục

```text
ex04/
├── index.html
├── css/style.css
├── images/da-nang.jpg
├── images/ex04-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex04/` trên trình duyệt, hoặc mở `ex04/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy bài viết. Dưới 600px tiêu đề nhỏ lại và ảnh thấp hơn.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Ảnh toàn cảnh: rộng hết bài viết, cao tối đa 280px, cắt vừa khung không méo */
.anh-banner {
    display: block;
    width: 100%;
    max-height: 280px;
    object-fit: cover;
    border-radius: 8px;
    margin: 16px 0;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 04](images/ex04-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex04/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
