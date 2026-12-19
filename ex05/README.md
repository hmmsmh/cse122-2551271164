# Bài 05 – Trang giới thiệu Công ty Hoa tươi Nhân Ái

Trang hai cột: ảnh hoa hồng bên trái, bên phải là hai mục Giới thiệu và Liên hệ với danh sách ký hiệu vuông và tròn. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex05/>

## Kỹ thuật chính

- CSS Grid `grid-template-columns: 220px 1fr`.
- `list-style-type: square` và `circle` cho hai danh sách.
- Nhãn mục `display: inline-block` nền hồng `#FFC0CB`.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.
- Khi máy ở chế độ tối, nền ngoài tối đi và nội dung nằm trên một tờ giấy trắng, màu của đề giữ nguyên.

## Cấu trúc thư mục

```text
ex05/
├── index.html
├── css/style.css
├── images/Rose.gif
├── images/ex05-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex05/` trên trình duyệt, hoặc mở `ex05/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy hai cột. Dưới 600px hai cột xếp chồng thành một.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Lưới 2 cột: cột ảnh cố định 220px, cột nội dung chiếm phần còn lại (1fr) */
.bo-cuc-2-cot {
    display: grid;
    grid-template-columns: 220px 1fr;
    gap: 24px;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 05](images/ex05-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex05/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
