function layAnhSo(so) {
    return 'images/0' + so + '.gif';
}

function capNhat() {
    const now = new Date();
    const gio = now.getHours();
    const phut = now.getMinutes();
    const giay = now.getSeconds();

        document.getElementById('gio-chuc').src = layAnhSo(Math.floor(gio / 10));
    document.getElementById('gio-don-vi').src = layAnhSo(gio % 10);
    document.getElementById('phut-chuc').src = layAnhSo(Math.floor(phut / 10));
    document.getElementById('phut-don-vi').src = layAnhSo(phut % 10);
    document.getElementById('giay-chuc').src = layAnhSo(Math.floor(giay / 10));
    document.getElementById('giay-don-vi').src = layAnhSo(giay % 10);
    document.querySelector('.dong-ho').setAttribute(
        'aria-label',
        'Thời gian hiện tại ' + [gio, phut, giay].map(value => String(value).padStart(2, '0')).join(':')
    );

    const loiChaoEl = document.getElementById('loi-chao');
    if (gio < 12) {
        loiChaoEl.textContent = 'Chào buổi sáng';
    } else if (gio <= 17) {
        loiChaoEl.textContent = 'Chào buổi chiều';
    } else {
        loiChaoEl.textContent = 'Chào buổi tối';
    }
}

capNhat();
setInterval(capNhat, 1000);
