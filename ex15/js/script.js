const phepTinhEl = document.getElementById('phep-tinh');
const ketQuaEl = document.getElementById('ket-qua');
const banPhimEl = document.querySelector('.ban-phim');

let bieuThuc = '';

function capNhatManHinh() {
    phepTinhEl.textContent = bieuThuc;
}

function tinhToanAnToan(chuoi) {
    const chuanHoa = chuoi
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-');

    if (!/^[0-9+\-*/.%()\s]+$/.test(chuanHoa)) {
        throw new Error('Biểu thức không hợp lệ');
    }

    const ketQua = Function('"use strict"; return (' + chuanHoa + ')')();
    if (!Number.isFinite(ketQua)) {
        throw new Error('Lỗi phép tính');
    }
    return ketQua;
}

banPhimEl.addEventListener('click', function (event) {
    const nut = event.target.closest('button');
    if (!nut) return;

    const action = nut.dataset.action;
    const value = nut.dataset.value;

    if (action === 'clear') {
        bieuThuc = '';
        phepTinhEl.textContent = '';
        ketQuaEl.textContent = '0';
        return;
    }

    if (action === 'calculate') {
        if (!bieuThuc) return;
        try {
            const ketQua = tinhToanAnToan(bieuThuc);
            ketQuaEl.textContent = ketQua;
        } catch (err) {
            ketQuaEl.textContent = 'Lỗi';
        }
        return;
    }

    if (value !== undefined) {
        bieuThuc += value;
        capNhatManHinh();
    }
});
