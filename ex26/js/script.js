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

        // Bỏ lời nhắc cũ trước khi kiểm tra lại, nếu không ô đã sửa vẫn bị coi là sai
        for (const field of form.elements) field.setCustomValidity?.('');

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

        // Trên điện thoại hộp kết quả nằm dưới mép màn hình: cuộn vừa đủ để thấy; đang thấy rồi thì không cuộn
        result.scrollIntoView({ block: 'nearest' });
    });

    // Lời nhắc tiếng Việt cho từng ô, thay cho câu mặc định theo ngôn ngữ của trình duyệt
    const messages = {
        hoTen: 'Vui lòng nhập họ và tên.',
        maSv: 'Vui lòng nhập mã sinh viên.',
        email: 'Vui lòng nhập email, ví dụ sv@tlu.edu.vn.',
        commitment: 'Vui lòng đánh dấu cam kết trước khi đăng ký.'
    };

    // Khi còn ô chưa hợp lệ, trình duyệt chặn việc gửi và phát sự kiện "invalid" trên ô đó.
    // Sự kiện này không nổi bọt nên phải bắt ở pha capture; lúc đó thông báo cũ không còn đúng nữa.
    form.addEventListener('invalid', (event) => {
        hideResult();
        const field = event.target;
        if (field.validity.typeMismatch) {
            field.setCustomValidity('Email chưa đúng dạng, ví dụ sv@tlu.edu.vn.');
        } else if (field.validity.patternMismatch) {
            field.setCustomValidity('Mã sinh viên gồm đúng 10 chữ số, ví dụ 2251172001.');
        } else if (field.validity.valueMissing && messages[field.id]) {
            field.setCustomValidity(messages[field.id]);
        }
    }, true);

    // Người dùng sửa ô: xoá lời nhắc riêng để trình duyệt kiểm tra lại giá trị mới
    const clearMessage = (event) => event.target.setCustomValidity?.('');
    form.addEventListener('input', clearMessage);
    form.addEventListener('change', clearMessage);

    // Bấm "Nhập lại": trình duyệt tự đưa các ô về giá trị ban đầu, ở đây ẩn thông báo và lời nhắc
    form.addEventListener('reset', () => {
        hideResult();
        for (const field of form.elements) field.setCustomValidity?.('');
    });
}
