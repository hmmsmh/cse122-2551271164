# Bài 10 – Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

Biểu mẫu liên hệ trên thẻ trắng: họ tên, email, số điện thoại, chủ đề, nội dung, hộp kiểm đồng ý và hai nút Gửi liên hệ, Nhập lại. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex10/>

## Kỹ thuật chính

- `<label for>` nối với `id` của từng ô nhập.
- Kiểu ô nhập HTML5: `email`, `tel`, `select`, `textarea`, `checkbox`; thuộc tính `required`.
- Hàng hai cột bằng CSS Grid `1fr 1fr`.
- Bảng màu khai báo bằng biến CSS trong `:root`.
- `autocomplete` cho họ tên, email, số điện thoại; `aria-describedby` nối biểu mẫu với dòng mô tả.

## Cấu trúc thư mục

```text
ex10/
├── index.html
├── css/style.css
├── images/ex10-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex10/` trên trình duyệt, hoặc mở `ex10/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Điền các ô rồi bấm **Gửi liên hệ**; bấm **Nhập lại** để trả các ô về giá trị ban đầu. Dưới 600px mỗi ô chiếm một hàng.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Hàng 2 cột ngang nhau cho các trường ngắn */
.dong-2-cot {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 10](images/ex10-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex10/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
