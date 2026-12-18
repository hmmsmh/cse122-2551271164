# Bài 13 – Đồng hồ số điện tử thời gian thực

Đồng hồ `hh:mm:ss` ghép từ ảnh chữ số GIF, tự nhảy mỗi giây và có lời chào theo buổi. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex13/>

## Kỹ thuật chính

- Tách chữ số: hàng chục `Math.floor(n / 10)`, hàng đơn vị `n % 10`, ánh xạ sang `00.gif` … `09.gif`.
- `setInterval(tick, 1000)` cập nhật mỗi giây; chỉ đổi `src` khi chữ số thay đổi.
- Dấu hai chấm nhấp nháy bằng `@keyframes`, đứng yên khi máy bật chế độ giảm chuyển động.

## Cấu trúc thư mục

```text
ex13/
├── index.html
├── css/style.css
├── js/script.js
├── images/ (00.gif … 09.gif, haicham.gif)
├── images/ex13-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex13/` trên trình duyệt, hoặc mở `ex13/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang: đồng hồ chạy theo giờ của máy.
2. Lời chào đổi theo buổi: trước 12 giờ là sáng, 12–17 giờ là chiều, từ 18 giờ là tối.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
function showNumber(n, tensImage, unitsImage) {
    showDigit(tensImage, Math.floor(n / 10));   // chữ số hàng chục
    showDigit(unitsImage, n % 10);              // chữ số hàng đơn vị
}
```

## Ảnh chụp giao diện

![Giao diện Bài 13](images/ex13-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex13/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
