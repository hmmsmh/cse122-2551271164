/* Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) */
'use strict';

const form = document.querySelector('.signup');
const nameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const successMessage = document.getElementById('success-message');

// Email hợp lệ: phần tên, ký tự @, rồi tên miền có dấu chấm (ví dụ an.nv@tlu.edu.vn)
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Luật kiểm tra: mỗi hàm trả về lý do lỗi, hợp lệ thì trả về chuỗi rỗng

// 1. Họ và tên: không được để trống, tối thiểu 2 ký tự
function checkName() {
    const value = nameInput.value.trim();

    if (value === '') {
        return 'Họ và tên không được để trống';
    }
    if (value.length < 2) {
        return 'Họ và tên phải có ít nhất 2 ký tự';
    }
    return '';
}

// 2. Email: phải có @ và tên miền phía sau
function checkEmail() {
    const value = emailInput.value.trim();

    if (EMAIL_PATTERN.test(value)) {
        return '';
    }
    if (value === '') {
        return 'Email không được để trống';
    }
    if (!value.includes('@')) {
        return 'Email không hợp lệ (thiếu ký tự @)';
    }

    const domain = value.slice(value.lastIndexOf('@') + 1);
    if (!/^[^\s.]+(\.[^\s.]+)+$/.test(domain)) {
        return 'Email không hợp lệ (thiếu tên miền)';
    }
    return 'Email không đúng định dạng';
}

// 3. Mật khẩu: ít nhất 6 ký tự
function checkPassword() {
    if (passwordInput.value.length < 6) {
        return 'Mật khẩu phải có ít nhất 6 ký tự';
    }
    return '';
}

// 4. Xác nhận mật khẩu: không rỗng và khớp chính xác với ô Mật khẩu
function checkConfirm() {
    if (confirmInput.value === '') {
        return 'Vui lòng nhập lại mật khẩu';
    }
    if (confirmInput.value !== passwordInput.value) {
        return 'Mật khẩu xác nhận không khớp';
    }
    return '';
}

// Ghép từng ô nhập với hàm kiểm tra của nó
const fields = [
    { input: nameInput, check: checkName },
    { input: emailInput, check: checkEmail },
    { input: passwordInput, check: checkPassword },
    { input: confirmInput, check: checkConfirm }
];

// Phản hồi trực quan: đổi viền ô nhập và dòng thông báo dưới ô

// Kiểm tra một trường rồi hiện kết quả; trả về true nếu trường đó hợp lệ
function validateField(field) {
    const error = field.check();
    const isValid = error === '';
    const message = document.getElementById(field.input.getAttribute('aria-describedby'));

    // Ô nhập: viền xanh (.valid) khi đúng, viền đỏ nền hồng (.invalid) khi sai
    field.input.classList.toggle('valid', isValid);
    field.input.classList.toggle('invalid', !isValid);
    field.input.setAttribute('aria-invalid', !isValid);

    // Dòng thông báo: <div class="message valid"> hoặc <div class="message invalid">
    message.className = isValid ? 'message valid' : 'message invalid';
    message.textContent = isValid ? '✓ Hợp lệ' : `✗ ${error}`;

    return isValid;
}

// Gắn sự kiện

// Bấm nút Đăng ký: kiểm tra cả 4 trường
form.addEventListener('submit', (event) => {
    event.preventDefault();     // không tải lại trang

    const results = fields.map(validateField);      // kiểm tra hết, không dừng ở lỗi đầu tiên
    const isFormValid = results.every((isValid) => isValid);

    successMessage.hidden = !isFormValid;

    if (!isFormValid) {
        fields[results.indexOf(false)].input.focus();   // về ô sai đầu tiên để sửa
    }
});

// Người dùng gõ sửa: kiểm tra lại ngay ô đang gõ
form.addEventListener('input', (event) => {
    const field = fields.find((item) => item.input === event.target);

    // Sự kiện đến từ phần tử không thuộc bốn trường thì bỏ qua
    if (!field) {
        return;
    }

    successMessage.hidden = true;
    validateField(field);

    // Sửa ô Mật khẩu thì ô Xác nhận (nếu đã nhập) cũng phải được đối chiếu lại
    if (event.target === passwordInput && confirmInput.value !== '') {
        validateField(fields[3]);
    }
});
