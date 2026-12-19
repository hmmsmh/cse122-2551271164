# Bài 16 – Danh sách việc cần làm (To-do List)

Thêm việc, đánh dấu hoàn thành và xoá việc; dòng thống kê tự đếm số việc chưa xong. Bài thuộc môn CSE122 – Phát triển ứng dụng Web cơ bản, Trường Đại học Thủy lợi.

Bản chạy trực tuyến: <https://hmmsmh.github.io/cse122-2551271164/ex16/>

## Kỹ thuật chính

- Mảng trạng thái `tasks` gồm các đối tượng `{ id, name, done }`.
- DOM API `createElement`, `append`, `remove`, `classList.toggle`; nội dung ghi bằng `textContent`.
- Dùng `<form>` với sự kiện `submit` nên bấm **Thêm** hay nhấn Enter đều được; một trình lắng nghe `click` chung cho cả danh sách.
- Danh sách được ghi nhớ bằng `localStorage`, tải lại trang không mất; việc đã xong có dấu ✓ trong ô, không chỉ đổi màu.

## Cấu trúc thư mục

```text
ex16/
├── index.html
├── css/style.css
├── js/script.js
├── images/ex16-preview.jpg
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/hmmsmh/cse122-2551271164.git
cd cse122-2551271164
npm start
```

Mở `localhost:3000/ex16/` trên trình duyệt, hoặc mở `ex16/index.html` bằng Live Server của VS Code.

## Cách sử dụng

1. Gõ tên việc rồi bấm **Thêm** hoặc nhấn Enter.
2. Bấm vào một dòng để đánh dấu hoàn thành, bấm lần nữa để bỏ đánh dấu.
3. Bấm **Xoá** để xoá việc khỏi danh sách.

Đoạn mã tiêu biểu, trích từ `js/script.js`:

```js
function toggleTask(id, item) {
    const task = tasks.find((current) => current.id === id);
    if (!task) return;      // dòng không còn trong mảng (trang bị can thiệp): bỏ qua

    task.done = !task.done;
    item.classList.toggle('done', task.done);
    item.querySelector('.o-kiem').setAttribute('aria-pressed', task.done);
    updateCounter();
}
```

## Ảnh chụp giao diện

![Giao diện Bài 16](images/ex16-preview.jpg)

## Đã kiểm tra

- [x] Màu sắc, kích thước và bố cục theo đúng đặc tả của đề.
- [x] Không tràn ngang từ 320px đến 1920px.
- [x] Ở giao diện tối chỉ nền ngoài tối đi, màu của đề giữ nguyên; tôn trọng cài đặt giảm chuyển động, dùng được bằng bàn phím.
- [x] HTML và CSS hợp lệ, trang không báo lỗi trên console.

## Yêu cầu

- Trình duyệt hiện đại: Chrome, Edge, Firefox hoặc Safari bản mới.
- Không cần cài đặt hay build; Node.js chỉ cần khi chạy bằng `npm start`.

## Xử lý sự cố

- Ảnh không hiện: mở trang từ đúng thư mục `ex16/` và giữ nguyên tên tệp trong `images/` (đường dẫn tương đối, phân biệt chữ hoa và chữ thường).
- `npm start` báo lỗi: cài Node.js, hoặc mở trang bằng Live Server của VS Code.
- Thao tác trên trang không phản hồi: kiểm tra trình duyệt có đang tắt JavaScript hay không.

## Tác giả

- **Họ và tên:** Vũ Gia Huy
- **MSSV:** 2551271164
- **Email:** 2551271164@e.tlu.edu.vn
- **Repository:** <https://github.com/hmmsmh/cse122-2551271164>
