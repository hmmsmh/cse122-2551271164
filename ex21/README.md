# Bài 21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang 4 vùng banner, menu, nội dung và quảng cáo, chia bằng `grid-template-areas`. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex21/>

## Kỹ thuật chính

- Bản đồ vùng `"banner banner banner"` / `"menu main qc"` với 3 cột `200px 1fr 160px`.
- Menu nền chuyển sắc `#C62828 → #8E0000`; banner có logo và ảnh nền.
- `@media (max-width: 768px)` gộp về 1 cột chỉ bằng cách khai báo lại bản đồ vùng.
- JavaScript: phím mũi tên lên, xuống, Home, End chuyển giữa các liên kết của menu.
- Bốn mục menu dẫn tới các bài cùng chủ đề trong repo (`../ex01/`, `../ex12/`, `../ex13/`, `../ex18/`); ba mục menu con là liên kết nhảy tới khung nội dung.

## Cấu trúc thư mục

```text
ex21/
├── index.html
├── css/style.css
├── js/script.js
├── images/ (logo, ảnh nền, 2 ảnh quảng cáo)
├── images/ex21-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex21/` trên trình duyệt, hoặc mở `ex21/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang ở màn hình rộng để thấy đủ 4 vùng.
2. Nhấn Tab vào menu rồi dùng phím mũi tên lên và xuống.
3. Thu hẹp cửa sổ xuống ≤ 768px: các vùng xếp thành 1 cột.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.layout {
    display: grid;
    grid-template-columns: 200px 1fr 160px;
    grid-template-rows: auto 1fr;
    grid-template-areas:
        "banner banner banner"
        "menu   main   qc";
    min-height: 100dvh;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 21](images/ex21-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.
- [x] `npm run lint` (html-validate và csstree-validator) không báo lỗi.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex21/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
