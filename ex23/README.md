# Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

6 ảnh danh thắng trên lưới 3 cột; rê chuột vào ảnh nào thì ảnh đó phóng to trong khung, đáy ảnh có lớp phủ ghi tên địa danh. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex23/>

## Kỹ thuật chính

- Lưới `repeat(3, 1fr)`; ô ảnh `overflow: hidden`, bo góc 12px, ảnh cao 180px với `object-fit: cover`.
- `transform: scale(1.12)` khi `:hover`, chuyển mượt nhờ `transition` 0.4s.
- Lớp phủ `position: absolute` với nền `linear-gradient`.
- JavaScript: ô ảnh nhận tiêu điểm bằng phím Tab và có `aria-label`; chạm bằng ngón tay hoặc bút thì ô phóng to, kể cả trên máy vừa có chuột vừa có màn hình cảm ứng (xét `pointerType` ở từng lần chạm).

## Cấu trúc thư mục

```text
ex23/
├── index.html
├── css/style.css
├── js/script.js
├── images/ (6 ảnh .jpg)
├── images/ex23-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex23/` trên trình duyệt, hoặc mở `ex23/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Rê chuột lên từng ảnh để thấy ảnh phóng to.
2. Nhấn Tab để đi qua các ảnh bằng bàn phím.
3. Trên điện thoại: chạm vào ảnh để phóng to, chạm lần nữa để thu về.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.o-anh:hover img,
.o-anh:focus-visible img,
.zoomed img {
    transform: scale(1.12);
}
```

## Ảnh chụp giao diện

![Giao diện Bài 23](images/ex23-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Ở giao diện tối chỉ nền ngoài tối đi, màu của đề giữ nguyên; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex23/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
