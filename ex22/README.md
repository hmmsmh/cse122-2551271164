# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Nút gạt chuyển cả trang giữa chế độ Sáng và Tối bằng cách bật hoặc tắt một class trên `<body>`. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex22/>

## Kỹ thuật chính

- 5 biến màu của đề (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`) khai báo trong `:root` và ghi đè trong `body.toi`.
- Nút gạt 64 × 32px là `<button role="switch">`; chấm tròn trượt bằng `transform: translateX(32px)`.
- `classList.toggle('toi', isDark)`; trang luôn mở ở chế độ Sáng, lựa chọn của người dùng được nhớ bằng `localStorage`.
- `transition` 0.3s cho màu nền, chữ và viền.

## Cấu trúc thư mục

```text
ex22/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex22-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex22/` trên trình duyệt, hoặc mở `ex22/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Bấm nút gạt để đổi chế độ; dòng ghi chú cuối trang báo chế độ đang bật.
2. Dùng bàn phím: nhấn Tab tới nút gạt rồi nhấn phím cách.
3. Tải lại trang: chế độ đã chọn lần trước được giữ nguyên; lần mở đầu tiên luôn là chế độ Sáng.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
function setTheme(isDark) {
    document.body.classList.toggle('toi', isDark);

    // Báo trạng thái và hành động sắp tới của nút gạt cho trình đọc màn hình
    toggle.setAttribute('aria-checked', String(isDark));
    toggle.setAttribute('aria-label', isDark ? 'Tắt chế độ tối' : 'Bật chế độ tối');

    // Đổi dòng ghi chú cuối trang
    note.textContent = isDark
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (mặc định).';

    // Ghi nhớ lựa chọn cho lần mở trang sau; không ghi được thì bỏ qua, trang vẫn chạy
    try {
        localStorage.setItem(STORAGE_KEY, isDark ? 'toi' : 'sang');
    } catch {
        /* localStorage bị chặn */
    }
}
```

## Ảnh chụp giao diện

![Giao diện Bài 22](images/ex22-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex22/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
