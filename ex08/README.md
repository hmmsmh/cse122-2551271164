# Bài 08 – Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?”

Cổng thông tin có menu dọc bên trái; mỗi mục là một liên kết neo nhảy tới chuyên mục tương ứng, cuối mỗi chuyên mục có liên kết về đầu trang. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex08/>

## Kỹ thuật chính

- Liên kết neo `href="#tinh-yeu"` tới `id="tinh-yeu"`, `href="#top"` về đầu trang.
- `scroll-behavior: smooth` và `scroll-margin-top` cho việc cuộn.
- CSS Grid `210px 1fr` cho bố cục, mỗi bài viết là lưới `1fr 140px`.
- Bảng màu khai báo bằng biến CSS trong `:root`.
- `<nav aria-label>`, viền `:focus-visible` cho liên kết và `<footer>` cuối trang.

## Cấu trúc thư mục

```text
ex08/
├── index.html
├── css/style.css
├── images/Am_thuc.jpg
├── images/Nhac_dan_ca.jpg
├── images/Suc_khoe_03.jpg
├── images/comtrua.jpg
├── images/nhac_thieu_nhi.jpg
├── images/nosmoke.jpg
├── images/traucau.jpg
├── images/ex08-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex08/` trên trình duyệt, hoặc mở `ex08/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Bấm một mục trong menu để nhảy tới chuyên mục; bấm “Về đầu trang” để quay lại. Dưới 760px menu chuyển lên trên.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Vùng nội dung chính */
main {
    padding: 22px;
}

.topic {
    scroll-margin-top: 12px;        /* chừa khoảng trống phía trên khi nhảy tới bằng liên kết neo */
}
```

## Ảnh chụp giao diện

![Giao diện Bài 08](images/ex08-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex08/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
