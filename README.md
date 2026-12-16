# CSE122 – Bài tập thực hành Phát triển ứng dụng Web cơ bản

24 trang web tĩnh viết bằng HTML5, CSS3 và JavaScript thuần, mỗi bài một thư mục `exNN` (môn CSE122, Trường Đại học Thủy lợi). Từ Bài 12, mỗi trang đều co giãn theo màn hình, có chế độ tối tự động và dùng được bằng bàn phím.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **GitHub:** [hmmsmh](https://github.com/hmmsmh)
- **Demo:** <https://hmmsmh.github.io/cse122-2551271164/>

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start   # chạy "npx serve ." rồi mở localhost:3000/ex12/
```

Không cần build. Cách khác: mở thư mục bằng VS Code, bấm chuột phải `ex12/index.html`, chọn **Open with Live Server**.

## Cách sử dụng

Bấm tên bài trong bảng cuối trang để mở bản demo; cột “Thao tác” ghi cách dùng. Ví dụ Bài 12: nhập Ngày, Tháng, Năm rồi bấm **In lịch**, tờ lịch đổi ngay mà không tải lại trang.

```js
// ex12/js/script.js
const date = new Date(year, month - 1, day);
```

## Cấu trúc

```text
cse122-2551271164/
├── exNN/          # index.html, css/style.css, js/script.js, images/
├── docs/          # ảnh chụp exNN-preview.jpg
├── package.json   # npm start
└── README.md
```

## Ảnh chụp giao diện

| | | | | | |
|-|-|-|-|-|-|
| ![ex01](docs/ex01-preview.jpg) | ![ex02](docs/ex02-preview.jpg) | ![ex03](docs/ex03-preview.jpg) | ![ex04](docs/ex04-preview.jpg) | ![ex05](docs/ex05-preview.jpg) | ![ex06](docs/ex06-preview.jpg) |
| ![ex07](docs/ex07-preview.jpg) | ![ex08](docs/ex08-preview.jpg) | ![ex09](docs/ex09-preview.jpg) | ![ex10](docs/ex10-preview.jpg) | ![ex11](docs/ex11-preview.jpg) | ![ex12](docs/ex12-preview.jpg) |
| ![ex13](docs/ex13-preview.jpg) | ![ex14](docs/ex14-preview.jpg) | ![ex15](docs/ex15-preview.jpg) | ![ex16](docs/ex16-preview.jpg) | ![ex17](docs/ex17-preview.jpg) | ![ex18](docs/ex18-preview.jpg) |
| ![ex19](docs/ex19-preview.jpg) | ![ex20](docs/ex20-preview.jpg) | ![ex21](docs/ex21-preview.jpg) | ![ex22](docs/ex22-preview.jpg) | ![ex23](docs/ex23-preview.jpg) | ![ex24](docs/ex24-preview.jpg) |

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
| 18 | [Bông điên điển](https://hmmsmh.github.io/cse122-2551271164/ex18/) | Grid `2fr 1fr` |
| 19 | [Mũi Né](https://hmmsmh.github.io/cse122-2551271164/ex19/) | `text-shadow` |
| 20 | [Hiệu ứng ảnh](https://hmmsmh.github.io/cse122-2551271164/ex20/) | Bấm 13 nút `filter` |
| 21 | [Grid Areas](https://hmmsmh.github.io/cse122-2551271164/ex21/) | `grid-template-areas` |
| 22 | [Sáng / Tối](https://hmmsmh.github.io/cse122-2551271164/ex22/) | Bấm công tắc |
| 23 | [Hover Zoom](https://hmmsmh.github.io/cse122-2551271164/ex23/) | Rê chuột lên ảnh |
| 24 | [Bảng giá](https://hmmsmh.github.io/cse122-2551271164/ex24/) | Grid 3 gói |
