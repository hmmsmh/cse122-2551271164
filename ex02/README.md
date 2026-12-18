# Bài 02 – Quảng cáo tour du lịch “Hành trình Trung Hoa”

Khung quảng cáo nền vàng mù tạt chuyển sắc, chữ trắng căn đều hai lề, ảnh Vạn Lý Trường Thành nổi bên phải. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex02/>

## Kỹ thuật chính

- `linear-gradient(160deg, #C9A227, #A8861B)` cho nền khung.
- Ảnh trong `<figure>` dùng `float: right`, chữ chảy vòng quanh ảnh; khung dùng `display: flow-root` để ôm trọn ảnh.
- `text-align: justify` cho đoạn văn, `text-shadow` cho tiêu đề.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.

## Cấu trúc thư mục

```text
ex02/
├── index.html
├── css/style.css
├── images/greatwall.jpg
├── images/ex02-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex02/` trên trình duyệt, hoặc mở `ex02/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy khung quảng cáo. Dưới 600px ảnh thôi nổi và nằm riêng một hàng phía trên chữ.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Ảnh Vạn Lý Trường Thành: nổi bên phải, viền trắng mờ */
.photo {
    float: right;
    width: 266px;                   /* ảnh 260px + viền 3px mỗi bên */
    margin: 0 0 14px 18px;          /* chừa lề dưới và lề trái để chữ không dính sát ảnh */
}
```

## Ảnh chụp giao diện

![Giao diện Bài 02](images/ex02-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex02/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
