# Bài 27 – Danh lam thắng cảnh với Card, Dialog & Accordion

Trang **Danh lam thắng cảnh** kết hợp 3 thành phần của Bootstrap 6: lưới thẻ địa danh, hộp thoại chi tiết và khối câu hỏi thường gặp. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex27/>

## Kỹ thuật chính

- Lưới `row g-7` + `sm:col-6 lg:col-4`: 1, 2 rồi 3 cột; nút **Chi tiết** dính đáy thẻ nhờ `mt-auto`.
- Hộp thoại là thẻ `<dialog class="dialog">` gốc: trình duyệt tự lo nền mờ, phím Esc và giữ tiêu điểm; `aria-labelledby` và `aria-describedby` giúp trình đọc màn hình đọc cả tên lẫn lịch trình khi hộp mở.
- `js/script.js` nghe `show.bs.dialog`, đọc `data-title` / `data-info` của nút vừa bấm (`event.relatedTarget`); mỗi nút **Chi tiết** có nhãn kèm tên địa danh (ví dụ “Chi tiết Động Phong Nha”) để trình đọc màn hình phân biệt.
- Accordion dựng trên `<details name="ac">`: mở mục này thì mục kia tự đóng, không cần JavaScript.
- Rê chuột vào thẻ: thẻ nhấc lên bằng `transform: translateY(-4px)`.
- Ảnh JPEG nén ở chất lượng 82, kiểu progressive; tên tệp giữ đúng như đề.
- Mỗi thẻ địa danh là `<article class="card">`, phần câu hỏi thường gặp là `div.accordion#ac` của đề đặt trong một `<section>`. Thẻ tiêu đề giữ đúng như đề, cấp đề mục cho trình đọc màn hình khai báo bằng `aria-level`.
- Giá trị dùng chung khai báo một lần trong `:root` của `css/style.css`: `--card-photo-height`, `--card-lift`, `--motion`, `--open-text`, `--text-edge`.
- Khi in (`@media print`), nút **Chi tiết** ẩn đi và cả hai mục câu hỏi đều hiện nội dung.

## Cấu trúc thư mục

`js/script.js` là phần làm thêm để điền hộp thoại, nạp bằng `type="module"` nên tự chạy sau khi HTML đọc xong như `defer`.

```text
ex27/
├── index.html
├── css/style.css
├── js/script.js            (phần làm thêm)
├── images/ (3 ảnh .jpg)
├── images/ex27-preview.jpg (4 ảnh chụp: phần làm thêm)
├── images/ex27-state.jpg
├── images/ex27-dark.jpg
├── images/ex27-mobile.jpg
└── README.md
```

`ex27/index.html` là `bai27.html` trong đề bản cũ.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex27/` trên trình duyệt, hoặc mở `ex27/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Bấm **Chi tiết** trên một thẻ: hộp thoại hiện tên, lịch trình và giá vé của địa danh đó.
2. Đóng hộp thoại bằng nút **Đóng**, nút ✕ hoặc phím Esc.
3. Bấm **Chi phí dự kiến**: mục này mở ra, mục **Kinh nghiệm du lịch** tự đóng.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
    dialog.addEventListener('show.bs.dialog', (event) => {
        const button = event.relatedTarget;

        // Hộp thoại được mở bằng cách khác (không qua nút "Chi tiết") thì giữ nguyên nội dung cũ
        if (!button) return;

        // textContent chỉ ghi chữ thuần, không diễn giải nội dung thành mã HTML
        title.textContent = button.dataset.title ?? '';
        body.textContent = button.dataset.info ?? '';
    });
```

## Ảnh chụp giao diện

![Giao diện Bài 27](images/ex27-preview.jpg)

Hộp thoại chi tiết đang mở:

![Hộp thoại chi tiết đang mở](images/ex27-state.jpg)

Chế độ tối (theo cài đặt của máy): thẻ và hộp câu hỏi đổi sang nền tối, tiêu đề đỏ và nút Chi tiết giữ màu của đề:

![Giao diện tối của Bài 27](images/ex27-dark.jpg)

Màn hình 390px: các thẻ xếp một cột:

![Màn hình 390px: các thẻ xếp một cột](images/ex27-mobile.jpg)

## Đã kiểm tra

- [x] Lớp, thuộc tính và nội dung theo đúng đặc tả của đề (Bootstrap 6.0.0-alpha.2).
- [x] Không tràn ngang từ 320px đến 1920px, kể cả khi trình duyệt đặt cỡ chữ gấp đôi.
- [x] Sáng / tối tự đổi theo cài đặt của máy (`color-scheme: light dark` trong `:root`); dùng được bằng bàn phím.
- [x] Giảm chuyển động: thẻ chỉ nhấc lên khi máy không bật chế độ này (`prefers-reduced-motion`).
- [x] Trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Có kết nối mạng để nạp Bootstrap 6 từ CDN jsDelivr.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Trang mất kiểu dáng, chỉ còn chữ thô: máy không tải được Bootstrap từ CDN, hãy kiểm tra kết nối mạng.
- Ảnh không hiện: mở trang từ đúng thư mục `ex27/` và giữ nguyên tên tệp trong `images/` (phân biệt chữ hoa và chữ thường).
- Mở tệp bằng cách bấm đúp (`file://`): trình duyệt chặn `script` dạng module nên hộp thoại chỉ hiện lời nhắc thay cho thông tin địa danh; hãy dùng `npm start` hoặc Live Server.
- Nút bấm không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Giấy phép

Mã nguồn chỉ dùng cho mục đích học tập môn CSE122.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
