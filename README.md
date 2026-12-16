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
├── screenshots/       # ảnh chụp giao diện
├── package.json
└── README.md
```

## Ảnh chụp giao diện

| | | | | | |
|-|-|-|-|-|-|
| ![ex01](screenshots/ex01.jpg) | ![ex02](screenshots/ex02.jpg) | ![ex03](screenshots/ex03.jpg) | ![ex04](screenshots/ex04.jpg) | ![ex05](screenshots/ex05.jpg) | ![ex06](screenshots/ex06.jpg) |
| ![ex07](screenshots/ex07.jpg) | ![ex08](screenshots/ex08.jpg) | ![ex09](screenshots/ex09.jpg) | ![ex10](screenshots/ex10.jpg) | ![ex11](screenshots/ex11.jpg) | ![ex12](screenshots/ex12.jpg) |
| ![ex13](screenshots/ex13.jpg) | ![ex14](screenshots/ex14.jpg) | ![ex15](screenshots/ex15.jpg) | ![ex16](screenshots/ex16.jpg) | ![ex17](screenshots/ex17.jpg) | ![ex18](screenshots/ex18.jpg) |
| ![ex19](screenshots/ex19.jpg) | ![ex20](screenshots/ex20.jpg) | ![ex21](screenshots/ex21.jpg) | ![ex22](screenshots/ex22.jpg) | ![ex23](screenshots/ex23.jpg) | ![ex24](screenshots/ex24.jpg) |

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
