# CSE122 – Bài tập thực hành Phát triển ứng dụng Web cơ bản

24 trang web tĩnh viết bằng HTML5, CSS3 và JavaScript thuần, mỗi bài một thư mục `exNN` (môn CSE122, Trường Đại học Thủy lợi).

Từ Bài 12, mỗi trang đều co giãn theo màn hình, có chế độ tối tự động theo máy và dùng được bằng bàn phím.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **GitHub:** [hmmsmh](https://github.com/hmmsmh)

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start   # chạy "npx serve ." rồi mở localhost:3000/ex12/ trên trình duyệt
```

Dự án không cần build. Cách khác: mở thư mục bằng VS Code, bấm chuột phải `ex12/index.html`, chọn **Open with Live Server**.

## Cách sử dụng

Mở `exNN/index.html` của bài cần xem; cột “Thao tác” ở bảng cuối trang ghi cách dùng từng bài. Ví dụ Bài 12: nhập Ngày, Tháng, Năm rồi bấm **In lịch**, tờ lịch đổi ngay mà không tải lại trang.

```js
// ex12/js/script.js
const date = new Date(year, month - 1, day);
```

## Cấu trúc

```text
cse122-2551271164/
├── exNN/              # ex01 … ex24
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js   # bài có JavaScript
│   └── images/
├── docs/              # ảnh chụp giao diện exNN-preview.jpg
├── package.json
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

| Bài | Trang | Thao tác / kỹ thuật |
|-|-|-|
| 01 | [Trang thơ](ex01/) | `h1`, `p`, `hr` |
| 02 | [Tour Trung Hoa](ex02/) | `float`, gradient |
| 03 | [Vịnh Hạ Long](ex03/) | `::first-letter` |
| 04 | [Đà Nẵng](ex04/) | `object-fit` |
| 05 | [Hoa tươi Nhân Ái](ex05/) | Grid 2 cột |
| 06 | [Món ngon Hà Nội](ex06/) | `table` |
| 07 | [Double Rich](ex07/) | Grid 3 cột |
| 08 | [Cổng thông tin](ex08/) | `nav`, liên kết neo |
| 09 | [CV Online](ex09/) | Grid + Flexbox |
| 10 | [Biểu mẫu liên hệ](ex10/) | `form` |
| 11 | [Thư viện ảnh](ex11/) | `figure` |
| 12 | [In lịch tờ](ex12/) | Nhập ngày, bấm **In lịch** |
| 13 | [Đồng hồ số](ex13/) | Tự chạy theo giờ máy |
| 14 | [6 kỳ quan](ex14/) | Thẻ dựng từ mảng JS |
| 15 | [Máy tính](ex15/) | Bấm nút hoặc gõ phím, **=** để tính |
| 16 | [To-do List](ex16/) | Thêm, đánh dấu, xoá việc |
| 17 | [Kiểm tra biểu mẫu](ex17/) | Gõ vào ô để xem báo lỗi |
| 18 | [Bông điên điển](ex18/) | Grid `2fr 1fr`, `columns` |
| 19 | [Mũi Né](ex19/) | `text-shadow`, viền nét đứt |
| 20 | [Hiệu ứng ảnh](ex20/) | Bấm 13 nút để đổi `filter` |
| 21 | [Grid Areas](ex21/) | `grid-template-areas` |
| 22 | [Sáng / Tối](ex22/) | Bấm công tắc đổi giao diện |
| 23 | [Hover Zoom](ex23/) | Rê chuột lên ảnh |
| 24 | [Bảng giá](ex24/) | Grid 3 gói, `translateY` |
