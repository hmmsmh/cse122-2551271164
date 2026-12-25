/* Bài 28 - Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) */

// Cùng địa chỉ với thẻ <script> trong trang nên trình duyệt dùng lại đúng một bản Bootstrap
import { Carousel, Tab } from 'https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js';

// Máy đặt chế độ giảm chuyển động: ảnh không tự chuyển nữa, người xem tự bấm ‹ › hoặc chấm chỉ mục.
// Bootstrap chỉ tạo carousel tự chạy khi trang tải xong, nên tạo trước ở đây với autoplay: false.
const slider = document.getElementById('trinh');
if (slider && matchMedia('(prefers-reduced-motion: reduce)').matches) {
    Carousel.getOrCreateInstance(slider, { autoplay: false });
}

// Phím Tab đi vào bộ trình chiếu: tạm dừng để ảnh không đổi giữa chừng, đi ra thì chạy tiếp.
// Đã tự đổi ảnh (bấm nút, phím ← →) thì Bootstrap dừng hẳn, ở đây không bật lại
if (slider) {
    let resume = false;

    slider.addEventListener('focusin', (event) => {
        if (!event.target.matches(':focus-visible') || !slider.classList.contains('carousel-playing')) return;
        resume = true;
        Carousel.getOrCreateInstance(slider).pause();
    });
    slider.addEventListener('click', () => { resume = false; });
    slider.addEventListener('keydown', (event) => {
        if (event.key.startsWith('Arrow')) resume = false;
    });
    slider.addEventListener('focusout', (event) => {
        if (!resume || slider.contains(event.relatedTarget)) return;
        resume = false;
        Carousel.getOrCreateInstance(slider).cycle();
    });
}

// Cho trình đọc màn hình biết đây là bộ trình chiếu và đang ở ảnh thứ mấy, tên gì
if (slider) {
    slider.setAttribute('aria-roledescription', 'carousel');
    const slides = slider.querySelectorAll('.carousel-item');
    slides.forEach((slide, i) => {
        slide.setAttribute('role', 'group');
        slide.setAttribute('aria-roledescription', 'slide');
        slide.setAttribute('aria-label', `${i + 1} / ${slides.length}: ${slide.querySelector('h5')?.textContent ?? ''}`);
    });
}

const tabs = [...document.querySelectorAll('[data-bs-toggle="tab"]')];

// Địa chỉ có sẵn #t1, #t2 hoặc #t3 (ví dụ gửi link "ex28/#t3"): mở đúng tab đó.
// Không có #… (ví dụ bấm Back về địa chỉ ban đầu) thì là tab đầu tiên
function openFromHash() {
    const tab = location.hash ? tabs.find((button) => button.dataset.bsTarget === location.hash) : tabs[0];
    if (tab) Tab.getOrCreateInstance(tab).show();
}

// Đổi tab: ghi #t… lên thanh địa chỉ để chép link là mở lại đúng tab.
// replaceState không thêm mục vào lịch sử và không làm trang cuộn.
for (const tab of tabs) {
    tab.addEventListener('shown.bs.tab', () => {
        history.replaceState(null, '', tab.dataset.bsTarget);
    });
}

openFromHash();
window.addEventListener('hashchange', openFromHash);
