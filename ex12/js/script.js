function capNhatLoiChao() {
    const gio = new Date().getHours();
    const loiChaoEl = document.getElementById('loi-chao');
    if (gio < 12) {
        loiChaoEl.textContent = 'Chào buổi sáng!';
    } else if (gio <= 17) {
        loiChaoEl.textContent = 'Chào buổi chiều!';
    } else {
        loiChaoEl.textContent = 'Chào buổi tối!';
    }
}

function inLich(ngay, thang, nam) {
    const date = new Date(nam, thang - 1, ngay);
    const thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);

    document.getElementById('hien-thi-nam').textContent = date.getFullYear();
    document.getElementById('hien-thi-thang').textContent = 'Tháng ' + (date.getMonth() + 1);
    document.getElementById('hien-thi-ngay').textContent = date.getDate();
    document.getElementById('hien-thi-thu').textContent = thu;
}

document.getElementById('form-lich').addEventListener('submit', function (event) {
    event.preventDefault();
    const ngay = parseInt(document.getElementById('ngay').value, 10);
    const thang = parseInt(document.getElementById('thang').value, 10);
    const nam = parseInt(document.getElementById('nam').value, 10);
    inLich(ngay, thang, nam);
});

capNhatLoiChao();
inLich(24, 12, 2026);
