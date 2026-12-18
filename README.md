# CSE122 – Bài tập thực hành Phát triển ứng dụng Web cơ bản

30 trang web tĩnh, mỗi bài một thư mục `exNN` (môn CSE122, Trường Đại học Thủy lợi). Bài 01–24 viết bằng HTML5, CSS3 và JavaScript thuần; Bài 25–30 dùng Bootstrap 6 nạp từ CDN. Từ Bài 12, mỗi trang co giãn theo màn hình và dùng được bằng bàn phím.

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
npm start   # chạy "npx serve ." rồi mở localhost:3000/exNN/ (NN từ 01 đến 30)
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
├── package.json   # npm start
├── .gitignore
└── README.md
```

## Ảnh chụp giao diện

| | | | | |
|-|-|-|-|-|
| ![ex12](ex12/images/ex12-preview.jpg) | ![ex13](ex13/images/ex13-preview.jpg) | ![ex14](ex14/images/ex14-preview.jpg) | ![ex15](ex15/images/ex15-preview.jpg) | ![ex16](ex16/images/ex16-preview.jpg) |
| ![ex17](ex17/images/ex17-preview.jpg) | ![ex18](ex18/images/ex18-preview.jpg) | ![ex19](ex19/images/ex19-preview.jpg) | ![ex20](ex20/images/ex20-preview.jpg) | ![ex21](ex21/images/ex21-preview.jpg) |
| ![ex22](ex22/images/ex22-preview.jpg) | ![ex23](ex23/images/ex23-preview.jpg) | ![ex24](ex24/images/ex24-preview.jpg) | ![ex25](ex25/images/ex25-preview.jpg) | ![ex26](ex26/images/ex26-preview.jpg) |
| ![ex27](ex27/images/ex27-preview.jpg) | ![ex28](ex28/images/ex28-preview.jpg) | ![ex29](ex29/images/ex29-preview.jpg) | ![ex30](ex30/images/ex30-preview.jpg) |  |

Bài 01–11: ảnh trong `images/` của từng bài.

## Danh sách bài tập

Bài 01–11 (HTML và CSS; demo ghi trong README của bài): [Trang thơ](ex01/), [Tour Trung Hoa](ex02/), [Vịnh Hạ Long](ex03/), [Đà Nẵng](ex04/), [Hoa tươi Nhân Ái](ex05/), [Món ngon Hà Nội](ex06/), [Double Rich](ex07/), [Cổng thông tin](ex08/), [CV Online](ex09/), [Biểu mẫu liên hệ](ex10/), [Thư viện ảnh](ex11/).

| Bài | Demo | Thao tác |
|-|-|-|
| 12 | [In lịch tờ](https://hmmsmh.github.io/cse122-2551271164/ex12/) | Nhập ngày, bấm **In lịch** |
| 13 | [Đồng hồ số](https://hmmsmh.github.io/cse122-2551271164/ex13/) | Tự chạy theo giờ máy |
| 14 | [6 kỳ quan](https://hmmsmh.github.io/cse122-2551271164/ex14/) | Thẻ dựng từ mảng JS |
| 15 | [Máy tính](https://hmmsmh.github.io/cse122-2551271164/ex15/) | Bấm nút hoặc gõ phím |
| 16 | [To-do List](https://hmmsmh.github.io/cse122-2551271164/ex16/) | Thêm, xoá việc |
| 17 | [Kiểm tra biểu mẫu](https://hmmsmh.github.io/cse122-2551271164/ex17/) | Gõ để xem báo lỗi |
| 18 | [Bông điên điển](https://hmmsmh.github.io/cse122-2551271164/ex18/) | Bấm tiêu đề hộp |
| 19 | [Mũi Né](https://hmmsmh.github.io/cse122-2551271164/ex19/) | Bấm ảnh để phóng to |
| 20 | [Hiệu ứng ảnh](https://hmmsmh.github.io/cse122-2551271164/ex20/) | Bấm 13 nút `filter` |
| 21 | [Grid Areas](https://hmmsmh.github.io/cse122-2551271164/ex21/) | Phím mũi tên trong menu |
| 22 | [Sáng / Tối](https://hmmsmh.github.io/cse122-2551271164/ex22/) | Bấm công tắc |
| 23 | [Hover Zoom](https://hmmsmh.github.io/cse122-2551271164/ex23/) | Rê chuột lên ảnh |
| 24 | [Bảng giá](https://hmmsmh.github.io/cse122-2551271164/ex24/) | Bấm nút để chọn gói |
| 25 | [Navbar & Grid](https://hmmsmh.github.io/cse122-2551271164/ex25/) | Bấm ☰ để mở menu |
| 26 | [Form CLB](https://hmmsmh.github.io/cse122-2551271164/ex26/) | Điền rồi bấm gửi |
| 27 | [Card, Dialog](https://hmmsmh.github.io/cse122-2551271164/ex27/) | Bấm **Chi tiết** |
| 28 | [Carousel & Tabs](https://hmmsmh.github.io/cse122-2551271164/ex28/) | Bấm ‹ › và các tab |
| 29 | [Bảng & phân trang](https://hmmsmh.github.io/cse122-2551271164/ex29/) | Bấm số trang |
| 30 | [Admin Dashboard](https://hmmsmh.github.io/cse122-2551271164/ex30/) | Bấm mục menu |
