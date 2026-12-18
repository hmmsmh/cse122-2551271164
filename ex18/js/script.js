/* Bài 18 - Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột */
'use strict';

// Hộp "Hương vị miền Nam" thu gọn được: bấm vào tiêu đề hộp để ẩn hoặc hiện danh sách 7 đặc sản
const heading = document.getElementById('specialties-title');
const list = document.getElementById('specialties-list');

// Chỉ gắn nút khi trang có đủ tiêu đề và danh sách; thiếu một trong hai thì giữ nguyên trang tĩnh
if (heading && list) {
    // Đặt chữ của tiêu đề vào một nút bấm, nhờ đó dùng được cả chuột lẫn bàn phím (Tab, Enter, phím cách)
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = heading.textContent;
    toggle.title = 'Bấm để thu gọn hoặc mở danh sách';
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-controls', list.id);     // nút này điều khiển danh sách nào
    heading.replaceChildren(toggle);

    toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';

        toggle.setAttribute('aria-expanded', String(!isOpen));
        list.hidden = isOpen;       // đang mở thì ẩn danh sách, đang ẩn thì mở lại
    });
}
