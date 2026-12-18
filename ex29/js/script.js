/* Bài 29 - Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6) */

// Bấm trang 1, 2, 3 (hoặc "Trước", "Sau") thì lớp .active chuyển sang trang tương ứng.
const pagination = document.querySelector('.pagination');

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
    const showPage = (index) => {
        if (index < 0 || index >= pages.length) return;    // không có trang trước trang 1, sau trang cuối

        pages.forEach((item, i) => {
            const link = item.querySelector('.page-link');
            item.classList.toggle('active', i === index);

            // aria-current="page" cho trình đọc màn hình biết đây là trang đang xem
            if (i === index) link?.setAttribute('aria-current', 'page');
            else link?.removeAttribute('aria-current');
        });

        setDisabled(previous, index === 0);
        setDisabled(next, index === pages.length - 1);
    };

    // Một trình nghe duy nhất trên <ul> xử lý mọi lần bấm vào các mục bên trong
    pagination.addEventListener('click', (event) => {
        const link = event.target.closest('.page-link');
        if (!link) return;

        event.preventDefault();     // không tải lại trang

        const current = pages.findIndex((item) => item.classList.contains('active'));
        const step = Number(link.dataset.step);     // -1 là "Trước", 1 là "Sau", NaN là một số trang
        const target = step ? current + step : pages.indexOf(link.closest('.page-item'));

        showPage(target);
    });
}
