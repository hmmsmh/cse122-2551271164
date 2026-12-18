# Bài 06 – Bảng danh sách “Các món ngon Hà Nội”

Trang liệt kê 8 món ngon Hà Nội trong một bảng 2 cột (STT và Tên món ăn), bên trái là ảnh minh họa. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex06/>

## Kỹ thuật chính

- Bảng dữ liệu ngữ nghĩa: `<table>`, `<caption>`, `<thead>`, `<tbody>`, `<th scope="col">`, `<td>`.
- `border-collapse: collapse` gộp viền các ô; dòng ngăn cách `1px solid #E0D6C2`.
- `tbody tr:nth-child(even)` tô nền dòng chẵn `#FDF8EF`, dòng lẻ `#FFFFFF`.
- Bố cục 2 cột bằng CSS Grid: `grid-template-columns: 220px 1fr; gap: 24px`.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.

## Cấu trúc thư mục

```text
ex06/
├── index.html
├── css/style.css
├── images/Bat.gif
├── images/ex06-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex06/` trên trình duyệt, hoặc mở `ex06/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy bảng 8 món. Thu hẹp cửa sổ xuống dưới 600px: ảnh chuyển lên trên, bảng xuống dưới.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Tô nền xen kẽ: dòng lẻ trắng #FFFFFF, dòng chẵn kem nhạt #FDF8EF */
tbody tr:nth-child(odd) {
    background: var(--color-white);
}

tbody tr:nth-child(even) {
    background: var(--color-even);
}
```

## Ảnh chụp giao diện

![Giao diện Bài 06](images/ex06-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung, màu và kích thước trong đề (nền `#FAF3E0`, tiêu đề `#E65100` 26px, cột STT 60px).
- [x] Không tràn ngang từ 320px đến 1366px.
- [x] Bảng có `<caption>` và `scope="col"` cho trình đọc màn hình.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex06/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
