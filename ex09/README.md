# Bài 09 – Trang Hồ sơ cá nhân trực tuyến (CV Online)

Thẻ CV hai cột: cột trái nền xanh chuyển sắc có avatar chữ và thông tin liên hệ, cột phải gồm giới thiệu, kỹ năng, học vấn và liên kết. Trang chỉ dùng HTML và CSS.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex09/>

## Kỹ thuật chính

- CSS Grid `grid-template-columns: 280px 1fr`.
- Avatar tròn vẽ bằng CSS (`border-radius: 50%`, Flexbox căn giữa).
- Chip kỹ năng xếp bằng Flexbox `flex-wrap: wrap`.
- Liên hệ dùng `mailto:`, `tel:` và liên kết thật; ký hiệu trang trí có `aria-hidden`.

## Cấu trúc thư mục

```text
ex09/
├── index.html
├── css/style.css
├── images/ex09-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex09/` trên trình duyệt, hoặc mở `ex09/index.html` bằng Live Server trong VS Code.

## Cách sử dụng

Bấm email hoặc số điện thoại để mở ứng dụng tương ứng. Dưới 700px hai cột xếp chồng.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
/* Avatar chữ: hình tròn nhờ border-radius 50%, chữ NA căn giữa bằng Flexbox */
.avatar {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 110px;
    height: 110px;
    margin: 0 auto 14px;
    background: var(--color-white);
    color: var(--color-blue);
    border-radius: 50%;
    font-size: 40px;
    font-weight: bold;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 09](images/ex09-preview.jpg)

## Đã kiểm tra

- [x] Đúng nội dung và bảng màu trong đề.
- [x] Không tràn ngang ở 375px, 700px và 1100px.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex09/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.

## Tác giả

Vũ Gia Huy – MSSV 2551271164 – <2551271164@e.tlu.edu.vn>
