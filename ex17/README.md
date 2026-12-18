# Bài 17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Biểu mẫu Đăng ký tài khoản gồm 4 trường, được kiểm tra ngay trên trình duyệt và báo kết quả dưới từng ô. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex17/>

## Kỹ thuật chính

- 4 hàm kiểm tra: họ tên từ 2 ký tự, email theo biểu thức chính quy, mật khẩu từ 6 ký tự, ô xác nhận phải khớp.
- Trường sai: viền `#dc2626`, nền `#fef2f2`, dòng `✗ lý do`. Trường đúng: viền `#16a34a`, dòng `✓ Hợp lệ`.
- Kiểm tra khi bấm **Đăng ký** (`submit`) và cả khi đang gõ (`input`); có `aria-describedby`, `aria-live`, `aria-invalid`.

## Cấu trúc thư mục

```text
ex17/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex17-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex17/` trên trình duyệt, hoặc mở `ex17/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Bấm **Đăng ký** khi các ô còn trống: cả 4 ô báo lỗi.
2. Gõ vào từng ô: thông báo dưới ô đổi ngay theo nội dung.
3. Khi cả 4 ô hợp lệ, bấm **Đăng ký** để thấy dòng báo thành công.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
function checkConfirm() {
    if (confirmInput.value === '') {
        return 'Vui lòng nhập lại mật khẩu';
    }
    if (confirmInput.value !== passwordInput.value) {
        return 'Mật khẩu xác nhận không khớp';
    }
    return '';
}
```

## Ảnh chụp giao diện

![Giao diện Bài 17](images/ex17-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Giữ đúng bảng màu của đề ở cả giao diện sáng lẫn tối; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex17/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
