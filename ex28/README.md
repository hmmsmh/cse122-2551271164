# Bài 28 – Trình chiếu ảnh Carousel & Tabs

Trang **Khám phá điểm đến** gồm bộ trình chiếu 3 ảnh có hộp chú thích và 3 tab Giới thiệu, Lịch trình, Chi phí (Bootstrap 6). Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex28/>

## Kỹ thuật chính

- `carousel carousel-overlay` với `data-bs-autoplay="true"`; hàng `carousel-overlay-controls` chứa nút lùi, 3 chấm chỉ mục và nút tiến.
- Bootstrap 6 bỏ `.carousel-caption`: hộp chú thích tự dựng bằng tiện ích `position-absolute bottom-0 start-50 translate-middle-x`.
- `nav nav-pills` + `tab-content`, chuyển tab bằng `data-bs-toggle="tab"`.
- `js/script.js` dùng `Tab` của Bootstrap: địa chỉ có `#t2` hoặc `#t3` mở đúng tab; đổi tab thì `history.replaceState` ghi lại `#t…`; máy bật giảm chuyển động thì tạo `Carousel` với `autoplay: false`; mỗi ảnh được gắn nhãn “1 / 3: Vịnh Hạ Long”… theo mẫu carousel của WAI-ARIA.
- Trong `css/style.css`: `.container` rộng tối đa 900px, ảnh cao 360px với `object-fit: cover`.
- Ảnh JPEG nén ở chất lượng 82, kiểu progressive; tên tệp giữ đúng như đề.
- Thẻ `h5` của chú thích giữ đúng như đề; `aria-level="2"` khai báo cấp đề mục cho trình đọc màn hình.
- Tab và nội dung tab nằm trong một `<section>` có nhãn riêng; dải ảnh chọn được bằng phím Tab, đổi ảnh bằng phím ← →.
- Giá trị dùng chung khai báo một lần trong `:root` của `css/style.css`: `--page-width`, `--slide-height`, `--caption-width`, `--dot-gap`, `--focus-ring`.
- `@media (forced-colors: active)`: chế độ tương phản cao của Windows vẫn thấy rõ tab đang chọn và mũi tên.

## Cấu trúc thư mục

```text
ex28/
├── index.html
├── css/style.css
├── js/script.js            (phần làm thêm)
├── images/ (3 ảnh .jpg)
├── images/ex28-preview.jpg (4 ảnh chụp: phần làm thêm)
├── images/ex28-state.jpg
├── images/ex28-dark.jpg
├── images/ex28-mobile.jpg
└── README.md
```

`ex28/index.html` là `bai28.html` trong đề bản cũ. `js/script.js` là phần làm thêm: thiếu nó, carousel và tab vẫn chạy.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex28/` trên trình duyệt, hoặc mở `ex28/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang: ảnh tự chuyển; rê chuột hoặc dùng phím Tab vào ảnh thì tạm dừng. Máy bật chế độ giảm chuyển động thì ảnh đứng yên, chỉ đổi khi bấm.
2. Bấm nút ‹ › hoặc 3 chấm chỉ mục để chuyển ảnh.
3. Bấm **Lịch trình** hoặc **Chi phí** để đổi nội dung khung bên dưới; dùng được phím mũi tên trái, phải.
4. Mở `ex28/#t3`: trang hiện sẵn tab **Chi phí**; chép địa chỉ sau khi đổi tab là mở lại đúng tab đó.

Đoạn mã tiêu biểu, trích từ `css/style.css`:

```css
.carousel-item img {
    max-width: 100%;  /* thiếu Bootstrap, ảnh vẫn không tràn trang */
    height: var(--slide-height);  /* 360px, khai báo trong :root */
    object-fit: cover;
}
```

## Ảnh chụp giao diện

![Giao diện Bài 28](images/ex28-preview.jpg)

Ảnh thứ hai và tab Lịch trình:

![Ảnh thứ hai và tab Lịch trình](images/ex28-state.jpg)

Chế độ tối (theo cài đặt của máy): nền trang và khung tab đổi sang tối; nút ‹ › và chấm chỉ mục giữ kiểu sáng (`data-bs-theme="light"`) để vẫn nổi trên ảnh tối như hang Sơn Đoòng:

![Chế độ tối (theo cài đặt của máy): nền trang và khung tab đổi sang tối; nút ‹ › và chấm chỉ mục giữ kiểu sáng (`data-bs-theme="light"`) để vẫn nổi trên ảnh tối như hang Sơn Đoòng](images/ex28-dark.jpg)

Màn hình 390px: chú thích nằm gọn trên một dòng:

![Màn hình 390px: chú thích nằm gọn trên một dòng](images/ex28-mobile.jpg)

## Đã kiểm tra

- [x] Lớp, thuộc tính và nội dung theo đúng đặc tả của đề (Bootstrap 6.0.0-alpha.2).
- [x] Không tràn ngang từ 320px đến 1920px, kể cả khi trình duyệt đặt cỡ chữ gấp đôi.
- [x] Sáng / tối tự đổi theo cài đặt của máy (`color-scheme: light dark` trong `:root`); dùng được bằng bàn phím.
- [x] Giảm chuyển động: máy bật chế độ này thì `js/script.js` tắt tự chạy, Bootstrap đổi ảnh không trượt.
- [x] Trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Có kết nối mạng để nạp Bootstrap 6 từ CDN jsDelivr.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Trang mất kiểu dáng, chỉ còn chữ thô: máy không tải được Bootstrap từ CDN, hãy kiểm tra kết nối mạng.
- Ảnh không hiện: mở trang từ đúng thư mục `ex28/` và giữ nguyên tên tệp trong `images/` (phân biệt chữ hoa và chữ thường).
- Mở tệp bằng cách bấm đúp (`file://`): trình duyệt chặn `script` dạng module nên link `#t2`, `#t3` không mở đúng tab; hãy dùng `npm start` hoặc Live Server.
- Nút bấm không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
