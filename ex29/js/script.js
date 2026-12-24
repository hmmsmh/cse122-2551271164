/* Bài 29 - Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6) */

// Bấm trang 1, 2, 3 (hoặc "Trước", "Sau") thì lớp .active chuyển sang trang tương ứng.
// Số trang đang xem được ghi lên thanh địa chỉ (?page=2), nhờ vậy tải lại hay gửi liên kết vẫn mở đúng trang.
const pagination = document.querySelector('.pagination');
const pageStatus = document.querySelector('[role="status"]');    // chỉ trình đọc màn hình đọc

if (pagination) {
    const items = [...pagination.querySelectorAll('.page-item')];
    const pages = items.filter((item) => !item.querySelector('[data-step]'));   // các mục 1, 2, 3
    const [previous, next] = items.filter((item) => item.querySelector('[data-step]'));

    // Khoá hoặc mở một nút "Trước" / "Sau"
    const setDisabled = (item, disabled) => {
        const link = item?.querySelector('.page-link');
        if (!link) return;

        item.classList.toggle('disabled', disabled);
        link.setAttribute('aria-disabled', String(disabled));
        link.tabIndex = disabled ? -1 : 0;
    };

    // Chuyển sang trang có chỉ số index (0 là trang 1)
    const showPage = (index, remember = true) => {
        if (!pages[index]) return;  // ngoài khoảng 1..3, số lẻ như 2.5 hoặc không phải số: bỏ qua

        pages.forEach((item, i) => {
            const link = item.querySelector('.page-link');
            item.classList.toggle('active', i === index);

            // aria-current="page" cho trình đọc màn hình biết đây là trang đang xem
            if (i === index) link?.setAttribute('aria-current', 'page');
            else link?.removeAttribute('aria-current');
        });

        setDisabled(previous, index === 0);
        setDisabled(next, index === pages.length - 1);

        // Câu này có sẵn trong HTML cho trang 1, ở đây đổi theo trang đang xem
        if (pageStatus) pageStatus.textContent = `Đang xem trang ${index + 1} trên ${pages.length}.`;

        // Ghi số trang lên thanh địa chỉ mà không tải lại và không thêm bước vào lịch sử duyệt
        if (remember) {
            const url = new URL(location.href);
            url.searchParams.set('page', index + 1);
            history.replaceState(null, '', url);
        }
    };

    // Một trình nghe duy nhất trên <ul> xử lý mọi lần bấm vào các mục bên trong
    pagination.addEventListener('click', (event) => {
        const link = event.target.closest('.page-link');
        if (!link) return;

        // Ctrl / Cmd / Shift + bấm: để trình duyệt mở trang đó ở tab hoặc cửa sổ mới
        if (event.ctrlKey || event.metaKey || event.shiftKey) return;

        event.preventDefault();     // không tải lại trang

        const current = pages.findIndex((item) => item.classList.contains('active'));
        const step = Number(link.dataset.step);     // -1 là "Trước", 1 là "Sau", NaN là một số trang
        const target = step ? current + step : pages.indexOf(link.closest('.page-item'));

        showPage(target);

        // Nút vừa bấm bị khoá (ví dụ bấm "Sau" tới trang cuối): chuyển tiêu điểm sang trang đang xem,
        // để người dùng bàn phím không bị đứng trên một nút đã tắt
        if (link.getAttribute('aria-disabled') === 'true') {
            pagination.querySelector('[aria-current="page"]')?.focus();
        }
    });

    // Mở trang bằng địa chỉ có sẵn ?page=2 hoặc ?page=3: chọn đúng trang đó
    const opened = Number(new URLSearchParams(location.search).get('page'));
    if (opened) showPage(opened - 1, false);
}
