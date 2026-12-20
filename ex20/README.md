# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

13 nút hiệu ứng áp lên một bức ảnh: filter, transform và bộ lọc SVG gợn sóng. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex20/>

## Kỹ thuật chính

- `filter`: `grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`; `transform`: `scaleX(-1)`, `scaleY(-1)`.
- Bộ lọc `<svg><filter id="song">` với `feTurbulence` và `feDisplacementMap`.
- Chữ ánh kim: `linear-gradient` kết hợp `background-clip: text`.
- JavaScript đổi class của ảnh theo `data-effect` của nút và cập nhật `aria-pressed`.

## Cấu trúc thư mục

```text
ex20/
├── index.html
├── css/style.css
├── js/script.js
├── images/hoahong.gif
├── images/ex20-preview.jpg
├── images/ex20-state.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex20/` trên trình duyệt, hoặc mở `ex20/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang: nút **Gray** được chọn sẵn, ảnh ở dạng đen trắng.
2. Bấm lần lượt 13 nút để xem từng hiệu ứng; nút đang chọn sáng màu xanh.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
toolbar?.addEventListener('click', (event) => {
    const button = event.target.closest('button');

    // Bấm vào khoảng trống giữa các nút, hoặc trang thiếu ảnh: không làm gì
    if (!button || !image) {
        return;
    }

    // Nút đang sáng (nếu có) trở về trạng thái thường
    const current = toolbar.querySelector('.active');
    if (current) {
        current.classList.remove('active');
        current.setAttribute('aria-pressed', 'false');
    }
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');

    // Mỗi hiệu ứng là một lớp CSS (gray, xray, ...) lấy từ thuộc tính data-effect của nút
    image.className = button.dataset.effect;
});
```

## Ảnh chụp giao diện

![Giao diện Bài 20](images/ex20-preview.jpg)

Hiệu ứng Wave (bộ lọc SVG `#song`) đang được chọn:

![Hiệu ứng Wave (bộ lọc SVG #song) đang được chọn](images/ex20-state.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex20/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
