# Bài 15 – Máy tính bỏ túi đơn giản (Calculator)

Máy tính có màn hình 2 dòng và bàn phím lưới 4 cột × 5 hàng; biểu thức được tự phân tích để tính, không dùng `eval`. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex15/>

## Kỹ thuật chính

- Bàn phím `grid-template-columns: repeat(4, 1fr)`, nút 0 dùng `grid-column: span 2`.
- Bộ phân tích biểu thức gồm 3 hàm `sum()`, `product()`, `factor()` đặt trong `calculate()`: nhân chia trước, cộng trừ sau, có ngoặc và phần trăm; danh sách phần tử và vị trí đọc là biến cục bộ, không dùng biến toàn cục.
- Một trình lắng nghe `click` chung cho 19 nút; gõ được từ bàn phím (Enter, Escape, `*`, `/`).

## Cấu trúc thư mục

```text
ex15/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex15-preview.jpg
├── images/ex15-state.jpg
└── README.md
```

Đề bản cũ ghi `bai15.html`; theo quy chuẩn nộp bài, tệp chính là `ex15/index.html`. Ba tệp bắt buộc là `index.html`, `css/style.css`, `js/script.js`; thư mục `images/` chỉ chứa ảnh chụp dùng trong README này.

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex15/` trên trình duyệt, hoặc mở `ex15/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Bấm `1 2 + 8 × 3 =`: kết quả là 36.
2. Nút `( )` tự mở hoặc đóng ngoặc; nút `C` xoá hết.
3. Chia cho 0 hoặc biểu thức sai: màn hình hiện `Lỗi`.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
    const product = () => {
        let value = factor();
        while (tokens[pos] === '×' || tokens[pos] === '÷') {
            value = tokens[pos++] === '×' ? value * factor() : value / factor();
        }
        return value;
    };
```

## Ảnh chụp giao diện

![Giao diện Bài 15](images/ex15-preview.jpg)

Sau khi bấm `1 2 + 8 × 3 =`:

![Sau khi bấm 1 2 + 8 × 3 =](images/ex15-state.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Có chế độ tối, tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex15/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
