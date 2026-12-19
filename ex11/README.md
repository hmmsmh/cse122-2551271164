# Bài 11 – Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

Sáu ảnh danh thắng trên lưới ba cột, mỗi ảnh nằm trong `<figure>` kèm chú thích `<figcaption>`, giao diện nền tối. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex11/>

## Kỹ thuật chính

- `<figure>` và `<figcaption>` gói ảnh với chú thích.
- CSS Grid `repeat(3, 1fr)`, `gap: 18px`.
- Ảnh cao 170px, `object-fit: cover` nên không méo.
- Bảng màu của đề khai báo bằng biến CSS trong `:root`.
- Rê chuột: thẻ ảnh nhấc lên bằng `transform: translateY(-4px)`; ba ảnh hàng dưới dùng `loading="lazy"`.

## Cấu trúc thư mục

```text
ex11/
├── index.html
├── css/style.css
├── images/1-vinh-ha-long.jpg
├── images/2-son-doong.jpg
├── images/3-thac-ban-gioc.jpg
├── images/4-fansipan.jpg
├── images/5-mekong.jpg
├── images/6-phong-nha.jpg
├── images/ex11-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex11/` trên trình duyệt, hoặc mở `ex11/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Mở trang là thấy sáu ảnh. Dưới 800px lưới còn hai cột, dưới 500px còn một cột.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Ảnh: cùng cao 170px, cắt vừa khung nên không bị méo */
figure img {
    display: block;                 /* xóa khe hở dưới đáy ảnh */
    width: 100%;
    height: 170px;
    object-fit: cover;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 11](images/ex11-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex11/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
