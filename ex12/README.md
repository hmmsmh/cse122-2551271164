# Bài 12 – In lịch tờ theo Ngày – Tháng – Năm

Nhập ngày, tháng, năm rồi bấm **In lịch**: tờ lịch bloc hiện năm, tháng, ngày, thứ trong tuần và lời chào theo giờ của máy, trang không tải lại. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex12/>

## Kỹ thuật chính

- `new Date(year, month - 1, day)` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` để tính thứ trong tuần.
- Sự kiện `submit` kèm `event.preventDefault()`; ngày không có thật (ví dụ 31/2) được báo lỗi ngay dưới biểu mẫu.
- Ảnh nền `images/Nen.gif` lặp lại; bảng màu khai báo bằng biến CSS và có chế độ tối.

## Cấu trúc thư mục

```text
ex12/
├── index.html
├── css/style.css
├── js/script.js
├── images/Nen.gif
├── images/ex12-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex12/` trên trình duyệt, hoặc mở `ex12/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang: tờ lịch hiện ngày 24/12/2026 và lời chào theo giờ của máy.
2. Nhập Ngày, Tháng, Năm rồi bấm **In lịch** hoặc nhấn Enter.
3. Nhập ngày không có thật như 31/2: ô Ngày viền đỏ và có dòng báo lỗi.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
function isValidDate(day, month, year) {
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 12](images/ex12-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex12/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
