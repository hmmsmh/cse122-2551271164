# Bài 18 – Bài viết “Bông điên điển” & danh sách ẩm thực 2 cột

Bài báo 2 cột (chữ bên trái, ảnh bên phải) và hộp “Hương vị miền Nam” chia danh sách 7 đặc sản thành 2 cột. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex18/>

## Kỹ thuật chính

- Khung bài báo `grid-template-columns: 2fr 1fr`.
- Chữ cái đầu rơi chỉ ở đoạn đầu tiên: `p:first-of-type::first-letter`.
- Hộp `<aside>` dùng `columns: 2`.
- JavaScript: bấm tiêu đề hộp để thu gọn hoặc mở danh sách (`aria-expanded`).

## Cấu trúc thư mục

```text
ex18/
├── index.html
├── css/style.css
├── js/script.js
├── images/Diendien.jpg
├── images/ex18-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex18/` trên trình duyệt, hoặc mở `ex18/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang để đọc bài viết.
2. Bấm vào tiêu đề **Hương vị miền Nam** để thu gọn hoặc mở danh sách.
3. Thu hẹp cửa sổ xuống ≤ 640px: bài báo còn 1 cột.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.columns p:first-of-type::first-letter {
    float: left;
    margin-right: 8px;
    font-size: 3rem;
    font-weight: bold;
    line-height: 1;
    color: var(--color-orange);
}
```

## Ảnh chụp giao diện

![Giao diện Bài 18](images/ex18-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Ở giao diện tối chỉ nền ngoài tối đi, màu của đề giữ nguyên; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex18/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
