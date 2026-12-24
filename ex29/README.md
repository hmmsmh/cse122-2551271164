# Bài 29 – Bảng dữ liệu sinh viên & Phân trang

**Bảng kết quả học tập** của 5 sinh viên bằng Bootstrap 6: bảng sọc, huy hiệu trạng thái, thanh phân trang. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex29/>

## Kỹ thuật chính

- `table-responsive` > `table table-striped table-hover align-middle`; đầu bảng tối nhờ `<thead data-bs-theme="dark">`.
- `<caption class="visually-hidden">` đặt tên và tóm tắt bảng cho trình đọc màn hình; tiêu đề cột có `scope="col"`; cột `#` được đọc là “Số thứ tự”.
- Huy hiệu `badge theme-success` (Đạt) và `badge theme-warning` (Thi lại); `badge-lg` cho huy hiệu học kỳ.
- `js/script.js` chuyển lớp `.active` và `aria-current="page"` sang trang vừa bấm, khoá nút **Trước** / **Sau** ở hai đầu, và ghi số trang lên thanh địa chỉ (`?page=2`) bằng `history.replaceState`. Nút vừa bấm bị khoá thì tiêu điểm chuyển sang trang đang xem; có `<noscript>`; vùng `role="status"` báo “Đang xem trang 2 trên 3.”
- Khi in ra giấy (`@media print`), thanh phân trang ẩn đi và bảng hiện đủ bề ngang.
- Tiêu đề `h4` của đề có `aria-level="1"` vì là đề mục chính của trang.
- Khung bảng là `<section class="card">`; khoảng cách thanh tiêu đề lấy từ biến `--header-gap`, bóng chữ lấy từ `--text-edge` trong `:root`.
- `@media (forced-colors: active)`: chế độ tương phản cao của Windows vẫn thấy rõ số trang đang xem.

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex29-preview.jpg
├── images/ex29-state.jpg
├── images/ex29-dark.jpg
└── README.md
```

`ex29/index.html` là `bai29.html` trong đề bản cũ. `js/script.js` và `images/` là phần làm thêm.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex29/` trên trình duyệt, hoặc mở `ex29/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Bấm trang **2** hoặc **3**: ô đang chọn chuyển sang trang đó.
2. Bấm **Trước** / **Sau** để lùi hoặc tiến một trang; tải lại trang vẫn ở đúng trang đang xem.
3. Thu hẹp cửa sổ xuống 375px: bảng cuộn ngang trong khung, trang không bị vỡ; huy hiệu học kỳ xuống dòng dưới tiêu đề thay vì dính sát vào chữ.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
    const showPage = (index, remember = true) => {
        if (!pages[index]) return;  // ngoài khoảng 1..3, số lẻ như 2.5 hoặc không phải số: bỏ qua

        pages.forEach((item, i) => {
            const link = item.querySelector('.page-link');
            item.classList.toggle('active', i === index);

            // aria-current="page" cho trình đọc màn hình biết đây là trang đang xem
            if (i === index) link?.setAttribute('aria-current', 'page');
            else link?.removeAttribute('aria-current');
        });

        setDisabled(previous, index === 0);
        setDisabled(next, index === pages.length - 1);

        // Ghi số trang lên thanh địa chỉ mà không tải lại và không thêm bước vào lịch sử duyệt
        if (remember) {
            const url = new URL(location.href);
            url.searchParams.set('page', index + 1);
            history.replaceState(null, '', url);
        }
    };
```

## Ảnh chụp giao diện

![Giao diện Bài 29](images/ex29-preview.jpg)

Màn hình 390px, đang ở trang 2: bảng cuộn ngang trong khung:

![Màn hình 390px, đang ở trang 2: bảng cuộn ngang trong khung](images/ex29-state.jpg)

Chế độ tối theo cài đặt của máy:

![Chế độ tối theo cài đặt của máy](images/ex29-dark.jpg)

## Đã kiểm tra

- [x] Lớp, thuộc tính và nội dung theo đúng đặc tả của đề (Bootstrap 6.0.0-alpha.2).
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Giao diện sáng và tối do Bootstrap tự đổi theo cài đặt của máy; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] Trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Có kết nối mạng để nạp Bootstrap 6 từ CDN jsDelivr.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Trang mất kiểu dáng, chỉ còn chữ thô: máy không tải được Bootstrap từ CDN, hãy kiểm tra kết nối mạng.
- Bấm sang trang 2, 3 mà các dòng trong bảng không đổi: đúng thiết kế, đề chỉ có 5 sinh viên nên phân trang chỉ đổi trang đang chọn.
- Mở tệp bằng cách bấm đúp (`file://`): trình duyệt chặn `script` dạng module nên phân trang không đổi trang đang chọn; hãy dùng `npm start` hoặc Live Server.
- Nút bấm không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
