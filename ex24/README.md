# Bài 24 – Bảng giá dịch vụ 3 gói (Pricing Table)

Bảng giá 3 gói Starter, Pro và Team; gói Pro ở giữa được làm nổi bật. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex24/>

## Kỹ thuật chính

- Lưới `repeat(3, 1fr)`; thẻ dùng Flexbox dọc, danh sách quyền lợi `flex: 1` để nút luôn nằm sát đáy thẻ.
- `.plan.hot`: viền `2px solid #4f46e5`, `translateY(-10px)`, bóng `rgba(79, 70, 229, 0.22)`.
- Màn hình ≤ 768px: lưới còn 1 cột và bỏ `translateY`.
- JavaScript: bấm nút của gói nào thì dòng xác nhận ghi tên và giá gói đó.

## Cấu trúc thư mục

```text
ex24/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex24-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex24/` trên trình duyệt, hoặc mở `ex24/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang để so sánh 3 gói.
2. Bấm **Bắt đầu**, **Đăng ký ngay** hoặc **Liên hệ**: dòng xác nhận hiện dưới bảng giá.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.plan.hot {
    border: 2px solid var(--color-indigo);
    transform: translateY(-10px);
    box-shadow: 0 18px 40px var(--color-indigo-shadow);
}
```

## Ảnh chụp giao diện

![Giao diện Bài 24](images/ex24-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex24/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
