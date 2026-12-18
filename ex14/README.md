# Bài 14 – Trang chuyên đề 6 kỳ quan thiên nhiên Việt Nam

Lưới 3 cột × 2 hàng gồm 6 thẻ kỳ quan; các thẻ do JavaScript dựng từ một mảng đối tượng. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex14/>

## Kỹ thuật chính

- Mảng `wonders` và hàm `createCard()`; đưa vào trang bằng `replaceChildren(...wonders.map(createCard))`.
- CSS Grid `repeat(3, 1fr)`; ảnh cao 150px với `object-fit: cover` và viền đáy 3px.
- `<noscript>` báo khi trình duyệt tắt JavaScript; còn 2 cột ở ≤ 768px và 1 cột ở ≤ 480px.

## Cấu trúc thư mục

```text
ex14/
├── index.html
├── css/style.css
├── js/script.js
├── images/ (6 ảnh .jpg)
├── images/ex14-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex14/` trên trình duyệt, hoặc mở `ex14/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Mở trang: 6 thẻ kỳ quan hiện ngay.
2. Thu hẹp cửa sổ để thấy lưới chuyển từ 3 cột sang 2 cột rồi 1 cột.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
// Đổi mảng thành 6 thẻ rồi đặt vào lưới (thay luôn dòng thông báo noscript)
grid.replaceChildren(...wonders.map(createCard));
```

## Ảnh chụp giao diện

![Giao diện Bài 14](images/ex14-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Ở giao diện tối chỉ nền ngoài tối đi, màu của đề giữ nguyên; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex14/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
