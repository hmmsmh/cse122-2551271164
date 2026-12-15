# CSE122 – Bài tập thực hành Phát triển ứng dụng Web cơ bản

Repository bài tập thực hành môn **CSE122 – Phát triển ứng dụng Web cơ bản**, Trường Đại học Thủy lợi (TLU).

- **Sinh viên:** Vũ Gia Huy
- **Mã sinh viên:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn

## Giới thiệu (Description)

Mỗi bài tập là một trang web độc lập, đặt trong một thư mục riêng `exNN` (`ex01`, `ex02`, …).
Chương 1 (Bài 01–11) dùng HTML5 ngữ nghĩa và CSS3 thuần (Float, Flexbox, Grid, media query), không dùng thư viện ngoài.
Chương 2 (Bài 12–17) thêm JavaScript thuần để xử lý sự kiện và cập nhật nội dung trang.
Chương 3 (Bài 18–24) dùng CSS3 nâng cao: Grid Areas, `filter`, biến CSS, hiệu ứng hover. Tất cả đều không dùng thư viện ngoài.

| Bài | Thư mục | Nội dung | Kỹ thuật chính |
| :---: | --- | --- | --- |
| 01 | [`ex01`](ex01/) | Trang thơ “Bốn mùa” | `h1`, `p`, `br`, `hr`; căn giữa, in nghiêng, khung có viền |
| 02 | [`ex02`](ex02/) | Quảng cáo tour du lịch “Hành trình Trung Hoa” | ảnh `float: right`, `linear-gradient`, `text-align: justify`, `text-shadow` |
| 03 | [`ex03`](ex03/) | Trang giới thiệu Di sản Vịnh Hạ Long | nền gradient, khối sapo, drop cap `::first-letter`, ảnh nổi |
| 04 | [`ex04`](ex04/) | Trang giới thiệu thành phố Đà Nẵng | `text-transform: uppercase`, `object-fit: cover`, drop cap, thanh tiêu đề phụ |
| 05 | [`ex05`](ex05/) | Trang giới thiệu Công ty Hoa tươi Nhân Ái | Grid 2 cột, `list-style-type: square` và `circle` |
| 06 | [`ex06`](ex06/) | Bảng danh sách “Các món ngon Hà Nội” | `table`, `thead`, `tbody`, `border-collapse`, `tr:nth-child()` |
| 07 | [`ex07`](ex07/) | Trang chương trình khuyến mãi dầu gội Double Rich | Grid `1fr 1px 1fr` có vạch phân cách, ảnh nổi |
| 08 | [`ex08`](ex08/) | Cổng thông tin chuyên mục “Ai? Cái gì? Ở đâu?” | `header`, `nav`, `main`, `section`, liên kết neo `#id` |
| 09 | [`ex09`](ex09/) | Trang Hồ sơ cá nhân trực tuyến (CV Online) | `aside`, Grid `280px 1fr`, Flexbox, avatar `border-radius: 50%` |
| 10 | [`ex10`](ex10/) | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) | `form`, `label`, `input`, `select`, `textarea`, `button` |
| 11 | [`ex11`](ex11/) | Thư viện ảnh danh thắng Việt Nam | `figure`, `figcaption`, Grid 3 cột, `object-fit: cover` |
| 12 | [`ex12`](ex12/) | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | `new Date()`, `Intl.DateTimeFormat`, sự kiện `submit`, `event.preventDefault()` |
| 13 | [`ex13`](ex13/) | Đồng hồ số điện tử thời gian thực | `Date`, `setInterval`, `Math.floor`, phép chia lấy dư `%`, đổi `src` của `<img>` |
| 14 | [`ex14`](ex14/) | Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam” | mảng đối tượng, `forEach`, `createElement`, Grid 3 cột |
| 15 | [`ex15`](ex15/) | Máy tính bỏ túi đơn giản (Calculator) | Grid `repeat(4, 1fr)`, `grid-column: span 2`, tự phân tích biểu thức (không dùng `eval`) |
| 16 | [`ex16`](ex16/) | Quản lý danh sách việc cần làm (To-do List) | mảng trạng thái, `append`, `remove`, `classList.toggle`, sự kiện `submit` |
| 17 | [`ex17`](ex17/) | Kiểm tra dữ liệu biểu mẫu (Form Validation) | biểu thức chính quy, sự kiện `submit` và `input`, viền xanh / đỏ theo kết quả |
| 18 | [`ex18`](ex18/) | Bài viết “Bông điên điển” và danh sách ẩm thực 2 cột | Grid `2fr 1fr`, `p:first-of-type::first-letter`, `columns: 2` |
| 19 | [`ex19`](ex19/) | Trang địa danh “Mũi Né – Huyền bí và quyến rũ” | Grid `300px 1fr`, `text-shadow` kép, `border: 2px dashed` |
| 20 | [`ex20`](ex20/) | Phòng thí nghiệm hiệu ứng ảnh | `filter`, `transform`, bộ lọc SVG `feTurbulence`, `background-clip: text` |
| 21 | [`ex21`](ex21/) | Bố cục cổng thông tin 4 vùng | `grid-template-areas`, `grid-area`, `@media` gộp về 1 cột |
| 22 | [`ex22`](ex22/) | Chuyển đổi giao diện Sáng / Tối | biến CSS trong `:root`, ghi đè bằng `body.toi`, `classList.toggle`, `transition` |
| 23 | [`ex23`](ex23/) | Thư viện ảnh với hiệu ứng Hover Zoom | `overflow: hidden`, `transform: scale(1.12)`, lớp phủ `position: absolute` + `linear-gradient` |
| 24 | [`ex24`](ex24/) | Bảng giá dịch vụ 3 gói (Pricing Table) | Grid `repeat(3, 1fr)`, `translateY(-10px)`, Flexbox dọc với `flex: 1` |

Bài 25–30 (Chương 4 – Bootstrap) là phần tự chọn.

## Ảnh chụp giao diện (Screenshots)

| Bài 01 – Trang thơ | Bài 02 – Tour Trung Hoa | Bài 03 – Vịnh Hạ Long |
| :---: | :---: | :---: |
| ![Giao diện Bài 01](screenshots/ex01.jpg) | ![Giao diện Bài 02](screenshots/ex02.jpg) | ![Giao diện Bài 03](screenshots/ex03.jpg) |
| **Bài 04 – Đà Nẵng** | **Bài 05 – Hoa tươi Nhân Ái** | **Bài 06 – Món ngon Hà Nội** |
| ![Giao diện Bài 04](screenshots/ex04.jpg) | ![Giao diện Bài 05](screenshots/ex05.jpg) | ![Giao diện Bài 06](screenshots/ex06.jpg) |
| **Bài 07 – Double Rich** | **Bài 08 – Cổng thông tin** | **Bài 09 – CV Online** |
| ![Giao diện Bài 07](screenshots/ex07.jpg) | ![Giao diện Bài 08](screenshots/ex08.jpg) | ![Giao diện Bài 09](screenshots/ex09.jpg) |
| **Bài 10 – Biểu mẫu liên hệ** | **Bài 11 – Thư viện ảnh** | **Bài 12 – In lịch tờ** |
| ![Giao diện Bài 10](screenshots/ex10.jpg) | ![Giao diện Bài 11](screenshots/ex11.jpg) | ![Giao diện Bài 12](screenshots/ex12.jpg) |
| **Bài 13 – Đồng hồ số** | **Bài 14 – 6 kỳ quan** | **Bài 15 – Máy tính** |
| ![Giao diện Bài 13](screenshots/ex13.jpg) | ![Giao diện Bài 14](screenshots/ex14.jpg) | ![Giao diện Bài 15](screenshots/ex15.jpg) |
| **Bài 16 – To-do List** | **Bài 17 – Kiểm tra biểu mẫu** | **Bài 18 – Bông điên điển** |
| ![Giao diện Bài 16](screenshots/ex16.jpg) | ![Giao diện Bài 17](screenshots/ex17.jpg) | ![Giao diện Bài 18](screenshots/ex18.jpg) |
| **Bài 19 – Mũi Né** | **Bài 20 – Hiệu ứng ảnh** | **Bài 21 – Grid Areas** |
| ![Giao diện Bài 19](screenshots/ex19.jpg) | ![Giao diện Bài 20](screenshots/ex20.jpg) | ![Giao diện Bài 21](screenshots/ex21.jpg) |
| **Bài 22 – Sáng / Tối** | **Bài 23 – Hover Zoom** | **Bài 24 – Bảng giá** |
| ![Giao diện Bài 22](screenshots/ex22.jpg) | ![Giao diện Bài 23](screenshots/ex23.jpg) | ![Giao diện Bài 24](screenshots/ex24.jpg) |

## Cấu trúc thư mục (Project structure)

```text
cse122-2551271164/
├── README.md
├── .gitignore
├── screenshots/            # ảnh chụp giao diện từng bài
├── ex01/
│   ├── index.html
│   └── css/
│       └── style.css
├── ex02/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── images/
│       └── greatwall.jpg
├── ...
├── ex12/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── images/
│       └── Nen.gif
├── ...
└── ex24/
    ├── index.html
    └── css/
        └── style.css
```

Quy ước chung cho mỗi bài:

- Trang chính là `index.html`.
- Toàn bộ CSS viết trong `css/style.css`.
- Ảnh đặt trong `images/` và được nạp bằng đường dẫn tương đối.
- Bài nào có JavaScript thì viết toàn bộ trong `js/script.js` và nạp ở cuối thẻ `<body>`.

## Cài đặt (Installation)

Yêu cầu: [Git](https://git-scm.com/) và một trình duyệt hiện đại (Chrome, Edge, Firefox).

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
```

Dự án không cần cài thêm thư viện hay công cụ build.

## Cách chạy (Usage)

**Cách 1 – Live Server (khuyến nghị):**

1. Mở thư mục `cse122-2551271164` bằng Visual Studio Code.
2. Cài tiện ích mở rộng **Live Server**.
3. Bấm chuột phải vào `exNN/index.html` (ví dụ `ex12/index.html`) và chọn **Open with Live Server**.

**Cách 2 – Mở trực tiếp:** bấm đúp vào tệp `exNN/index.html` để mở bằng trình duyệt.

Để xem giao diện trên điện thoại, mở DevTools (`F12`) và bật chế độ thiết bị (`Ctrl + Shift + M`).

## Công nghệ sử dụng (Tech stack)

- HTML5: thẻ ngữ nghĩa (`header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`).
- CSS3: Float, Flexbox, Grid và Grid Areas, gradient, `filter`, `transform`, `transition`, biến màu trong `:root`, `@media` cho responsive.
- JavaScript thuần: truy cập và tạo phần tử DOM, sự kiện `submit`, `click`, `input`, `keydown`; đối tượng `Date`, `Intl.DateTimeFormat`, `setInterval`.
- Công cụ: Visual Studio Code, Live Server, Git và GitHub.

## Tác giả (Author / Contact)

| Thông tin | Chi tiết |
| --- | --- |
| Họ tên | Vũ Gia Huy |
| Mã sinh viên | 2551271164 |
| Email | [2551271164@e.tlu.edu.vn](mailto:2551271164@e.tlu.edu.vn) |
| GitHub | [hmmsmh](https://github.com/hmmsmh) |
| Trường | Trường Đại học Thủy lợi (TLU) |

## Nguồn ảnh (Credits)

Ảnh minh họa trong các thư mục `images/` lấy từ bộ tư liệu kèm đề bài của môn học.
