/* Bài 16 - Ứng dụng Quản lý danh sách việc cần làm (To-do List) */
'use strict';

// Lấy các phần tử cần dùng trên trang
const form = document.querySelector('.thanh-nhap');
const input = document.getElementById('new-task');
const list = document.getElementById('task-list');
const counter = document.querySelector('.chan-trang');

const STORAGE_KEY = 'ex16-tasks';     // tên ô nhớ trong localStorage

// Đọc danh sách đã lưu ở lần mở trước; chưa lưu, dữ liệu hỏng hay bị chặn thì trả về null
function readSavedTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : null;
    } catch {
        return null;
    }
}

// Mảng trạng thái: mỗi công việc là một đối tượng { id, name, done }
let tasks = readSavedTasks() ?? [
    { id: 1, name: 'Đọc chương HTML5 cơ bản', done: true },
    { id: 2, name: 'Làm bài tập CSS Grid', done: false },
    { id: 3, name: 'Quay video OBS nộp bài', done: false }
];
let nextId = Math.max(0, ...tasks.map((task) => task.id)) + 1;     // mã số cho việc thêm tiếp theo

// Dựng một dòng <li> cho một công việc
function createTaskItem(task) {
    const item = document.createElement('li');
    item.dataset.id = task.id;
    item.classList.toggle('done', task.done);

    const checkbox = document.createElement('button');
    checkbox.type = 'button';
    checkbox.className = 'o-kiem';
    checkbox.setAttribute('aria-label', `Đánh dấu hoàn thành: ${task.name}`);
    checkbox.setAttribute('aria-pressed', task.done);

    const name = document.createElement('span');
    name.className = 'ten-viec';
    name.textContent = task.name;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'nut-xoa';
    deleteButton.textContent = 'Xoá';
    deleteButton.setAttribute('aria-label', `Xoá việc: ${task.name}`);

    item.append(checkbox, name, deleteButton);
    return item;
}

// Gọi sau mỗi thao tác: đếm lại số việc chưa hoàn thành và ghi nhớ danh sách cho lần mở sau
function updateCounter() {
    const remaining = tasks.filter((task) => !task.done).length;
    counter.textContent = `Còn ${remaining} việc chưa hoàn thành`;

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
        /* localStorage bị chặn: trang vẫn chạy, chỉ không ghi nhớ */
    }
}

// Thêm việc mới vào cuối danh sách
function addTask(name) {
    const task = { id: nextId, name: name, done: false };
    nextId++;

    tasks.push(task);
    list.append(createTaskItem(task));
    updateCounter();
}

// Xóa một việc khỏi mảng và khỏi trang
function deleteTask(id, item) {
    tasks = tasks.filter((task) => task.id !== id);
    item.remove();
    updateCounter();
}

// Bật / tắt trạng thái hoàn thành
function toggleTask(id, item) {
    const task = tasks.find((current) => current.id === id);
    if (!task) return;      // dòng không còn trong mảng (trang bị can thiệp): bỏ qua

    task.done = !task.done;
    item.classList.toggle('done', task.done);
    item.querySelector('.o-kiem').setAttribute('aria-pressed', task.done);
    updateCounter();
}

// Gắn sự kiện
// Bấm nút "Thêm" hoặc nhấn Enter trong ô nhập đều phát sự kiện submit của biểu mẫu
form.addEventListener('submit', (event) => {
    event.preventDefault();             // chặn trình duyệt tải lại trang

    const name = input.value.trim();    // bỏ khoảng trắng thừa ở hai đầu
    if (name !== '') {
        addTask(name);
    }
    input.value = '';                   // xóa trắng ô nhập
    input.focus();                      // đặt lại con trỏ để nhập việc tiếp theo
});

// Một trình lắng nghe chung cho cả danh sách: bấm nút Xoá thì xóa, bấm chỗ khác trên dòng thì đổi trạng thái
list.addEventListener('click', (event) => {
    const item = event.target.closest('li');
    if (!item) {
        return;
    }
    const id = Number(item.dataset.id);

    if (event.target.closest('.nut-xoa')) {
        deleteTask(id, item);
    } else {
        toggleTask(id, item);
    }
});

// Hiện danh sách ban đầu
tasks.forEach((task) => {
    list.append(createTaskItem(task));
});
updateCounter();
