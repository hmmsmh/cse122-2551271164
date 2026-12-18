/* Bài 26 - Form đăng ký CLB Lập trình Web (Bootstrap 6) */
'use strict';

const form = document.getElementById('frmClb');
const result = document.getElementById('ketQua');

// Chỉ gắn sự kiện khi trang có đủ biểu mẫu và hộp kết quả
if (form && result) {
    // Ẩn hộp kết quả và xoá nội dung cũ
    const hideResult = () => {
        result.classList.add('d-none');
        result.textContent = '';
    };

    form.addEventListener('submit', (event) => {
        event.preventDefault();     // chặn tải lại trang

        // Cắt khoảng trắng thừa ở hai đầu: ô chỉ gõ dấu cách được coi là bỏ trống
        for (const id of ['hoTen', 'maSv', 'email']) {
            const field = form.elements[id];
            if (field) field.value = field.value.trim();
        }

        // Còn trường bắt buộc chưa hợp lệ: ẩn kết quả cũ và để trình duyệt chỉ ra ô cần sửa
        if (!form.checkValidity()) {
            hideResult();
            form.reportValidity();
            return;
        }

        const data = new FormData(form);

        // textContent coi mọi thứ người dùng gõ là chữ thường, không chạy như mã HTML
        result.textContent = `Đăng ký thành công: ${data.get('hoTen')} (${data.get('maSv')} - ${data.get('lop')}) | Kỹ năng: ${data.get('kn')}`;
        result.classList.remove('d-none');
    });

    // Khi còn ô chưa hợp lệ, trình duyệt chặn việc gửi và phát sự kiện "invalid" trên ô đó.
    // Sự kiện này không nổi bọt nên phải bắt ở pha capture; lúc đó thông báo cũ không còn đúng nữa.
    form.addEventListener('invalid', hideResult, true);

    // Bấm "Nhập lại": trình duyệt tự đưa các ô về giá trị ban đầu, ở đây chỉ cần ẩn thông báo
    form.addEventListener('reset', hideResult);
}
