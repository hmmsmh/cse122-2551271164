# CSE122 – Bài tập thực hành Phát triển ứng dụng Web cơ bản

24 trang web tĩnh viết bằng HTML5, CSS3 và JavaScript thuần, mỗi bài một thư mục `exNN` (môn CSE122, Trường Đại học Thủy lợi). Từ Bài 12, mỗi trang co giãn theo màn hình, có chế độ tối tự động và dùng được bằng bàn phím.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **GitHub:** <https://github.com/hmmsmh/cse122-2551271164>
- **Demo:** <https://hmmsmh.github.io/cse122-2551271164/>

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start   # chạy "npx serve ." rồi mở localhost:3000/exNN/ (NN từ 01 đến 24)
```

Không cần build. Cách khác: mở thư mục bằng VS Code, bấm chuột phải tệp `index.html` của bài cần xem, chọn **Open with Live Server**.

## Cách sử dụng

Bấm tên bài trong bảng cuối trang để mở bản demo; cột “Thao tác” ghi cách dùng. Mỗi thư mục bài có `README.md` riêng: kỹ thuật, cách dùng, đoạn mã và ảnh chụp. Mọi bài nạp tệp theo cùng một cách:

```html
<link rel="stylesheet" href="css/style.css">
<script src="js/script.js" defer></script>
```

## Cấu trúc

```text
cse122-2551271164/
├── exNN/          # index.html, css/, js/, images/, README.md
├── docs/          # ảnh chụp exNN-preview.jpg
├── package.json   # npm start
├── .gitignore
└── README.md
```

## Ảnh chụp giao diện

| | | | | |
|-|-|-|-|-|
| ![ex12](docs/ex12-preview.jpg) | ![ex13](docs/ex13-preview.jpg) | ![ex14](ex14/images/ex14-preview.jpg) | ![ex15](ex15/images/ex15-preview.jpg) | ![ex16](ex16/images/ex16-preview.jpg) |
| ![ex17](ex17/images/ex17-preview.jpg) | ![ex18](ex18/images/ex18-preview.jpg) | ![ex19](ex19/images/ex19-preview.jpg) | ![ex20](ex20/images/ex20-preview.jpg) | ![ex21](ex21/images/ex21-preview.jpg) |
| ![ex22](ex22/images/ex22-preview.jpg) | ![ex23](ex23/images/ex23-preview.jpg) | ![ex24](docs/ex24-preview.jpg) |  |  |

Ảnh Bài 01–11 nằm trong thư mục `images/` của từng bài.

## Danh sách bài tập

| Bài | Demo | Thao tác |
|-|-|-|
| 01 | [Trang thơ](https://hmmsmh.github.io/cse122-2551271164/ex01/) |  |
| 02 | [Tour Trung Hoa](https://hmmsmh.github.io/cse122-2551271164/ex02/) |  |
| 03 | [Vịnh Hạ Long](https://hmmsmh.github.io/cse122-2551271164/ex03/) |  |
| 04 | [Đà Nẵng](https://hmmsmh.github.io/cse122-2551271164/ex04/) |  |
| 05 | [Hoa tươi Nhân Ái](https://hmmsmh.github.io/cse122-2551271164/ex05/) |  |
| 06 | [Món ngon Hà Nội](https://hmmsmh.github.io/cse122-2551271164/ex06/) |  |
| 07 | [Double Rich](https://hmmsmh.github.io/cse122-2551271164/ex07/) |  |
| 08 | [Cổng thông tin](https://hmmsmh.github.io/cse122-2551271164/ex08/) |  |
| 09 | [CV Online](https://hmmsmh.github.io/cse122-2551271164/ex09/) |  |
| 10 | [Biểu mẫu liên hệ](https://hmmsmh.github.io/cse122-2551271164/ex10/) |  |
| 11 | [Thư viện ảnh](https://hmmsmh.github.io/cse122-2551271164/ex11/) |  |
| 12 | [In lịch tờ](https://hmmsmh.github.io/cse122-2551271164/ex12/) | Nhập ngày, bấm **In lịch** |
| 13 | [Đồng hồ số](https://hmmsmh.github.io/cse122-2551271164/ex13/) | Tự chạy theo giờ máy |
| 14 | [6 kỳ quan](https://hmmsmh.github.io/cse122-2551271164/ex14/) | Thẻ dựng từ mảng JS |
| 15 | [Máy tính](https://hmmsmh.github.io/cse122-2551271164/ex15/) | Bấm nút hoặc gõ phím |
| 16 | [To-do List](https://hmmsmh.github.io/cse122-2551271164/ex16/) | Thêm, đánh dấu, xoá việc |
| 17 | [Kiểm tra biểu mẫu](https://hmmsmh.github.io/cse122-2551271164/ex17/) | Gõ để xem báo lỗi |
| 18 | [Bông điên điển](https://hmmsmh.github.io/cse122-2551271164/ex18/) | Bấm tiêu đề hộp để thu gọn |
| 19 | [Mũi Né](https://hmmsmh.github.io/cse122-2551271164/ex19/) | Bấm ảnh để phóng to |
| 20 | [Hiệu ứng ảnh](https://hmmsmh.github.io/cse122-2551271164/ex20/) | Bấm 13 nút `filter` |
| 21 | [Grid Areas](https://hmmsmh.github.io/cse122-2551271164/ex21/) | Phím mũi tên trong menu |
| 22 | [Sáng / Tối](https://hmmsmh.github.io/cse122-2551271164/ex22/) | Bấm công tắc |
| 23 | [Hover Zoom](https://hmmsmh.github.io/cse122-2551271164/ex23/) | Rê chuột lên ảnh |
| 24 | [Bảng giá](https://hmmsmh.github.io/cse122-2551271164/ex24/) | Bấm nút để chọn gói |
