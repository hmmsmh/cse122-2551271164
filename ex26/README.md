# Bài 26 – Form đăng ký CLB Lập trình Web

Biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** dựng bằng Bootstrap 6; khi gửi hợp lệ, JavaScript hiện dòng kết quả ngay dưới biểu mẫu mà không tải lại trang. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex26/>

## Kỹ thuật chính

- Lưới biểu mẫu `row g-5` + `md:col-6`; mỗi ô là một `.form-field`, radio `.radio` và checkbox `.check` đặt thẳng trên `<input>`.
- `data-bs-validate` chỉ tô đỏ ô bắt buộc sau khi người dùng đã tương tác.
- `js/script.js`: `preventDefault()`, `checkValidity()`, ghi kết quả bằng `textContent` rồi bỏ lớp `d-none`; trên điện thoại trang tự cuộn để thấy hộp kết quả.
- `js/script.js` nạp bằng thẻ `<script>` thường ở cuối `<body>` như đề, lúc đó biểu mẫu đã có sẵn nên không cần `defer`.
- Chế độ tối: mũi tên của ô chọn **Lớp** đổi sang màu sáng (Bootstrap 6 alpha chỉ làm việc này khi có `data-bs-theme="dark"`).
- Lời nhắc lỗi tiếng Việt cho từng ô bằng `setCustomValidity()`, tự xoá khi người dùng sửa ô.
- Khung biểu mẫu là `<section class="card …">`.
- Giá trị dùng chung khai báo một lần trong `:root` của `css/style.css`: `--form-width`, `--result-gap`, `--button-gap`, `--result-text`, `--text-edge`.
- Khi in (`@media print`), dải tiêu đề và ô đã chọn giữ màu nền nên vẫn đọc được; hai nút và chữ mẫu trong ô trống không in ra.

## Cấu trúc thư mục

```text
ex26/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex26-preview.jpg  (images/: phần làm thêm)
├── images/ex26-state.jpg
├── images/ex26-dark.jpg
├── images/ex26-mobile.jpg
└── README.md
```

Đề bản cũ ghi `bai26.html`; theo quy chuẩn nộp bài, tệp chính là `ex26/index.html`. Ba tệp bắt buộc là `index.html`, `css/style.css`, `js/script.js`; thư mục `images/` chỉ chứa ảnh chụp dùng trong README này.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex26/` trên trình duyệt, hoặc mở `ex26/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Điền Họ và tên, Mã sinh viên, Email, chọn Lớp và Kỹ năng rồi bấm **Đăng ký ngay**.
2. Hộp xanh hiện: “Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …”.
3. Bỏ trống ô bắt buộc hoặc gõ email sai dạng: trình duyệt chỉ ra ô cần sửa kèm lời nhắc tiếng Việt, ví dụ “Vui lòng nhập mã sinh viên.”
4. Sửa thông tin sau khi gửi: hộp kết quả cũ ẩn đi, bấm **Đăng ký ngay** để gửi lại.
5. Bấm **Nhập lại**: biểu mẫu về ban đầu, hộp kết quả ẩn đi.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
        const data = new FormData(form);

        // textContent coi mọi thứ người dùng gõ là chữ thường, không chạy như mã HTML
        result.textContent = `Đăng ký thành công: ${data.get('hoTen')} (${data.get('maSv')} - ${data.get('lop')}) | Kỹ năng: ${data.get('kn')}`;
        result.classList.remove('d-none');
```

## Ảnh chụp giao diện

![Giao diện Bài 26](images/ex26-preview.jpg)

Sau khi gửi biểu mẫu hợp lệ:

![Sau khi gửi biểu mẫu hợp lệ](images/ex26-state.jpg)

Chế độ tối (theo cài đặt của máy): Bootstrap tự đổi nền thẻ và ô nhập, dải tiêu đề xanh giữ nguyên:

![Chế độ tối (theo cài đặt của máy): Bootstrap tự đổi nền thẻ và ô nhập, dải tiêu đề xanh giữ nguyên](images/ex26-dark.jpg)

Màn hình 390px: sau khi bấm Đăng ký ngay, trang tự cuộn tới hộp kết quả:

![Màn hình 390px: sau khi bấm Đăng ký ngay, trang tự cuộn tới hộp kết quả](images/ex26-mobile.jpg)

## Đã kiểm tra

- [x] Lớp, thuộc tính và nội dung theo đúng đặc tả của đề (Bootstrap 6.0.0-alpha.2).
- [x] Không tràn ngang từ 320px đến 1920px, kể cả khi trình duyệt đặt cỡ chữ gấp đôi.
- [x] Sáng / tối tự đổi theo cài đặt của máy (`color-scheme: light dark` trong `:root`); dùng được bằng bàn phím.
- [x] Giảm chuyển động: trang cuộn thẳng tới hộp kết quả, không có hiệu ứng trượt.
- [x] Trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Có kết nối mạng để nạp Bootstrap 6 từ CDN jsDelivr.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Trang mất kiểu dáng, chỉ còn chữ thô: máy không tải được Bootstrap từ CDN, hãy kiểm tra kết nối mạng.
- Bấm **Đăng ký ngay** mà hộp kết quả chưa hiện: còn ô bắt buộc bỏ trống hoặc email sai dạng, xem lời nhắc ngay tại ô đó.
- Nút bấm không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Giấy phép

Mã nguồn chỉ dùng cho mục đích học tập môn CSE122.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
