# Bài 25 – Trang du lịch với Navbar & Grid

Trang chủ **CSE.TLU Travel** dựng bằng Bootstrap 6: thanh điều hướng thu gọn thành drawer, khối Hero và lưới 12 cột với 3 thẻ địa danh. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex25/>

## Kỹ thuật chính

- `navbar lg:navbar-expand` kèm `<dialog class="drawer drawer-end">`: menu nằm ngang từ 1024px, hẹp hơn thì trượt ra từ bên phải.
- Lưới `row g-7` + `md:col-4`; thẻ `card h-100` cao bằng nhau, ảnh cao 180px với `object-fit: cover`.
- `js/script.js` đánh dấu mục menu vừa chọn (`.active`, `aria-current`) và đóng drawer sau khi chọn.
- Rê chuột vào thẻ: thẻ nhấc lên và ảnh phóng nhẹ bằng `transform`, chỉ khi máy không bật giảm chuyển động.
- Thẻ ngữ nghĩa: khối giới thiệu là `<section>`, mỗi thẻ địa danh là `<article>`; liên kết Wikipedia được mã hoá phần trăm (`V%E1%BB%8Bnh_H%E1%BA%A1_Long`).
- Giá trị dùng chung khai báo một lần trong `:root` của `css/style.css`: `--card-photo-height`, `--card-lift`, `--photo-zoom`, `--motion`, `--target-gap`.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── css/style.css
├── js/script.js
├── images/ (3 ảnh .jpg)
├── images/ex25-preview.jpg
├── images/ex25-state.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex25/` trên trình duyệt, hoặc mở `ex25/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang ở màn hình rộng: menu nằm ngang bên phải thanh điều hướng.
2. Thu hẹp cửa sổ dưới 1024px, bấm nút ☰ để mở menu; đóng bằng nút ✕ hoặc phím Esc.
3. Bấm **Điểm đến** hoặc **Liên hệ**: trang cuộn tới phần tương ứng.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.card-img-top {
    height: var(--card-photo-height);  /* 180px, khai báo trong :root */
    object-fit: cover;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 25](images/ex25-preview.jpg)

Màn hình 390px: menu mở dạng drawer:

![Màn hình 390px: menu mở dạng drawer](images/ex25-state.jpg)

## Đã kiểm tra

- [x] Lớp, thuộc tính và nội dung theo đúng đặc tả của đề (Bootstrap 6.0.0-alpha.2).
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Theo chế độ sáng / tối của máy: nền Hero lấy từ biến `--hero-bg` nên không bị chữ trắng trên nền trắng; dùng được bằng bàn phím.
- [x] Trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Có kết nối mạng để nạp Bootstrap 6 từ CDN jsDelivr.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Trang mất kiểu dáng, chỉ còn chữ thô: máy không tải được Bootstrap từ CDN, hãy kiểm tra kết nối mạng.
- Ảnh không hiện: mở trang từ đúng thư mục `ex25/` và giữ nguyên tên tệp trong `images/` (phân biệt chữ hoa và chữ thường).
- Nút bấm không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
