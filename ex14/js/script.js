/* Bài 14 - Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam" */
'use strict';

// ===== Mảng dữ liệu: mỗi kỳ quan là một đối tượng =====
// width, height là kích thước gốc của tệp ảnh, giúp trình duyệt giữ chỗ trước khi ảnh tải xong
const wonders = [
    {
        name: 'Vịnh Hạ Long',
        image: '1-vinh-ha-long.jpg',
        width: 1280,
        height: 855,
        description: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
    },
    {
        name: 'Hang Sơn Đoòng',
        image: '2-son-doong.jpg',
        width: 768,
        height: 1024,
        description: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
    },
    {
        name: 'Thác Bản Giốc',
        image: '3-thac-ban-gioc.jpg',
        width: 1280,
        height: 960,
        description: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
    },
    {
        name: 'Fansipan',
        image: '4-fansipan.jpg',
        width: 1280,
        height: 854,
        description: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
    },
    {
        name: 'Đồng bằng sông Cửu Long',
        image: '5-mekong.jpg',
        width: 1280,
        height: 853,
        description: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
    },
    {
        name: 'Động Phong Nha',
        image: '6-phong-nha.jpg',
        width: 1280,
        height: 763,
        description: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
    }
];

const grid = document.querySelector('.luoi-ky-quan');

// ===== Dựng một thẻ <article class="the"> từ một đối tượng kỳ quan =====
function createCard(wonder, index) {
    const card = document.createElement('article');
    card.className = 'the';

    const image = document.createElement('img');
    image.decoding = 'async';
    if (index > 0) {
        image.loading = 'lazy';     // chỉ ảnh đầu tiên tải ngay, các ảnh sau tải khi sắp hiện ra
    }
    image.src = `images/${wonder.image}`;
    image.alt = wonder.name;
    image.width = wonder.width;
    image.height = wonder.height;

    const title = document.createElement('h2');
    title.textContent = `${index + 1}. ${wonder.name}`;     // đánh số 1. đến 6.

    const description = document.createElement('p');
    description.textContent = wonder.description;

    card.append(image, title, description);
    return card;
}

// ===== Duyệt mảng và gắn lần lượt 6 thẻ vào lưới =====
wonders.forEach((wonder, index) => {
    grid.append(createCard(wonder, index));
});
