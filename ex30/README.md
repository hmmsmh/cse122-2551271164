# Bài 30 – Bảng điều khiển quản trị Admin Dashboard

Giao diện **CSE.TLU Admin** toàn màn hình dựng bằng Bootstrap 6: thanh bên, 4 thẻ chỉ số có thanh tiến độ và danh sách tiến độ theo chương. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex30/>

## Kỹ thuật chính

- Khung `container-fluid px-0` > `row g-0 min-vh-100`: thanh bên 230px, `main.col` chiếm phần còn lại.
- 4 thẻ chỉ số trên lưới `row g-5` + `md:col-3`; thanh tiến độ cao 6px nhờ biến `--bs-progress-height`.
- Cùng một lớp `theme-*` tô màu cho nút, huy hiệu và thanh tiến độ; `list-group-flush` khớp khít trong thẻ.
- `js/script.js` tô sáng mục vừa bấm trong thanh bên (đổi các lớp `active bg-primary rounded` và `fg-opacity-50`); bấm Back / Forward của trình duyệt thì mục được tô đổi theo.
- Rê chuột hoặc dùng phím Tab tới một mục chưa chọn: mục đó sáng lên giống nhau (`:hover` và `:focus-visible` dùng chung một quy tắc).
- Thanh tiến độ có `aria-valuetext` lấy từ con số trên thẻ (ví dụ “7.8 (78%)”), trình đọc màn hình không chỉ đọc phần trăm.
- Dưới 768px thanh bên trải hết bề ngang và nội dung xuống dưới; hàng tiêu đề có `gap` nên nút **+ Thêm bài tập** luôn cách chữ 1rem khi tiêu đề xuống hai dòng.
- 4 thẻ chỉ số là `<article class="card">`, khối tiến độ là `<section class="card">`. Thẻ tiêu đề giữ đúng như đề, cấp đề mục cho trình đọc màn hình khai báo bằng `aria-level`.
- Giá trị dùng chung khai báo một lần trong `:root` của `css/style.css`: `--sidebar-width`, `--bar-height`, `--gap`, `--row-gap`, `--hover-tint`, `--item-radius`, `--stat-min`, `--title-min`, `--text-edge`, `--sidebar-bg`, `--panel-bg`.
- `@media (forced-colors: active)`: chế độ tương phản cao của Windows vẫn thấy rõ mục menu đang chọn.
- Khi in (`@media print`), menu và nút ẩn đi, thanh tiến độ và huy hiệu giữ màu.

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex30-preview.jpg
├── images/ex30-state.jpg
├── images/ex30-dark.jpg
└── README.md
```

Đề bản cũ ghi `bai30.html`; theo quy chuẩn nộp bài, tệp chính là `ex30/index.html`. `js/script.js` là phần làm thêm cho thanh bên; `images/` chỉ chứa ảnh chụp cho README.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex30/` trên trình duyệt, hoặc mở `ex30/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang ở màn hình rộng: thanh bên bên trái, nội dung bên phải.
2. Bấm **Sinh viên**, **Bài tập** hoặc **Báo cáo**: trang cuộn tới khối tương ứng và mục đó được tô sáng.
3. Thu hẹp cửa sổ dưới 768px: 4 thẻ chỉ số xếp thành 1 cột.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.progress {
    --bs-progress-height: var(--bar-height);  /* 6px, khai báo trong :root */
}
```

## Ảnh chụp giao diện

![Giao diện Bài 30](images/ex30-preview.jpg)

Màn hình 390px: thanh bên nằm trên, các thẻ chỉ số xếp một cột:

![Màn hình 390px: thanh bên nằm trên, các thẻ chỉ số xếp một cột](images/ex30-state.jpg)

Chế độ tối (theo cài đặt của máy): thanh bên giữ nền đậm, thẻ chỉ số và khối tiến độ đổi sang nền tối:

![Chế độ tối (theo cài đặt của máy): thanh bên giữ nền đậm, thẻ chỉ số và khối tiến độ đổi sang nền tối](images/ex30-dark.jpg)

## Đã kiểm tra

- [x] Lớp, thuộc tính và nội dung theo đúng đặc tả của đề (Bootstrap 6.0.0-alpha.2).
- [x] Không tràn ngang từ 320px đến 1920px, kể cả khi phóng to chữ 200%; mở bằng cách bấm đúp vào tệp vẫn chạy.
- [x] Giảm chuyển động: trang không tự thêm hiệu ứng nào, hiệu ứng của Bootstrap tự tắt theo cài đặt của máy.
- [x] Sáng / tối theo cài đặt của máy (`color-scheme: light dark` trong `:root`): thanh bên giữ nền đậm qua `--sidebar-bg`, đầu thẻ "Tiến độ" đổi nền qua `--panel-bg`; dùng được bằng bàn phím.
- [x] Trang không báo lỗi trên console.
- Thuộc tính `style="width: …%"` trên thanh tiến độ là yêu cầu của đề, vì vậy trang có 4 chỗ dùng style nội tuyến.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Có kết nối mạng để nạp Bootstrap 6 từ CDN jsDelivr.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Trang mất kiểu dáng, chỉ còn chữ thô: máy không tải được Bootstrap từ CDN, hãy kiểm tra kết nối mạng.
- Bấm **+ Thêm bài tập** không có gì xảy ra: nút chỉ minh hoạ giao diện, đề không giao chức năng.
- Nút bấm không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
