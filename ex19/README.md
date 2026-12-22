# Bài 19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Trang giới thiệu 2 cột: ảnh đồi cát bên trái, tiêu đề đổ bóng và khung nội dung viền nét đứt bên phải. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex19/>

## Kỹ thuật chính

- Bố cục `grid-template-columns: 300px 1fr`.
- Tiêu đề `#C9A227` cỡ 28px với `text-shadow` hai lớp.
- Khung nội dung `2px dashed #E07B00`; từ khoá địa danh đặt trong `<strong>` màu `#C62828`.
- JavaScript: bấm vào ảnh để xem ở kích thước gốc, bấm lần nữa để thu về; vùng `role="status"` báo “Ảnh đang phóng to.” cho trình đọc màn hình.

## Cấu trúc thư mục

```text
ex19/
├── index.html
├── css/style.css
├── js/script.js
├── images/muine.jpg
├── images/ex19-preview.jpg
├── images/ex19-state.jpg
└── README.md
```

Đề bản cũ ghi `bai19.html`; theo quy chuẩn nộp bài, tệp chính là `ex19/index.html` và ảnh nằm trong `images/`. `js/script.js` là phần làm thêm: bấm vào ảnh để phóng to.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex19/` trên trình duyệt, hoặc mở `ex19/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang để xem bố cục 2 cột.
2. Bấm vào ảnh, hoặc nhấn Tab tới ảnh rồi nhấn Enter, để phóng to và thu nhỏ.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
h1 {
    margin: 0 0 14px;
    font-size: 28px;
    line-height: 1.2;
    color: var(--color-gold);
    /* lớp 1: viền sáng sát chữ; lớp 2: bóng mờ lệch xuống dưới bên phải */
    text-shadow: 1px 1px 0 var(--color-paper), 3px 3px 5px var(--color-shadow-title);
}
```

## Ảnh chụp giao diện

![Giao diện Bài 19](images/ex19-preview.jpg)

Ảnh đang phóng to, tiêu đề và khung chữ trải hết bề ngang bên dưới:

![Ảnh đang phóng to, tiêu đề và khung chữ trải hết bề ngang bên dưới](images/ex19-state.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Ở giao diện tối chỉ nền ngoài tối đi, màu của đề giữ nguyên; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex19/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
