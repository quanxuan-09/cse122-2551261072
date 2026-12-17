const formViec = document.getElementById('form-viec');
const inputViec = document.getElementById('input-viec');
const danhSachEl = document.getElementById('danh-sach');
const chanTrangEl = document.getElementById('chan-trang');
const thongBaoEl = document.getElementById('thong-bao');

let congViecs = [];
let idTiepTheo = 1;

function capNhatDanhSach() {
    danhSachEl.replaceChildren();

    if (congViecs.length === 0) {
        const trongEl = document.createElement('li');
        trongEl.className = 'trong';
        trongEl.textContent = 'Chưa có công việc nào.';
        danhSachEl.append(trongEl);
    }

    congViecs.forEach(function (congViec) {
        const mucEl = document.createElement('li');
        mucEl.className = congViec.done ? 'viec done' : 'viec';
        mucEl.dataset.id = congViec.id;

        const danhDauEl = document.createElement('button');
        danhDauEl.type = 'button';
        danhDauEl.className = 'o-kiem';
        danhDauEl.setAttribute('aria-pressed', String(congViec.done));
        danhDauEl.setAttribute(
            'aria-label',
            `${congViec.done ? 'Đánh dấu chưa hoàn thành' : 'Đánh dấu hoàn thành'}: ${congViec.title}`
        );

        const tenEl = document.createElement('span');
        tenEl.className = 'ten-viec';
        tenEl.textContent = congViec.title;

        const xoaEl = document.createElement('button');
        xoaEl.type = 'button';
        xoaEl.className = 'nut-xoa';
        xoaEl.textContent = 'Xoá';
        xoaEl.setAttribute('aria-label', `Xoá công việc: ${congViec.title}`);

        mucEl.append(danhDauEl, tenEl, xoaEl);
        danhSachEl.append(mucEl);
    });

    const chuaHoanThanh = congViecs.filter(function (congViec) {
        return !congViec.done;
    }).length;
    chanTrangEl.textContent = `Còn ${chuaHoanThanh} việc chưa hoàn thành`;
}

formViec.addEventListener('submit', function (event) {
    event.preventDefault();
    const title = inputViec.value.trim();

    if (!title) {
        thongBaoEl.textContent = 'Vui lòng nhập nội dung công việc.';
        inputViec.focus();
        return;
    }

    congViecs.push({ id: idTiepTheo, title: title, done: false });
    idTiepTheo += 1;
    inputViec.value = '';
    thongBaoEl.textContent = '';
    capNhatDanhSach();
    inputViec.focus();
});

inputViec.addEventListener('input', function () {
    thongBaoEl.textContent = '';
});

danhSachEl.addEventListener('click', function (event) {
    const mucEl = event.target.closest('li[data-id]');
    if (!mucEl) return;

    const id = Number(mucEl.dataset.id);
    const nutXoa = event.target.closest('.nut-xoa');

    if (nutXoa) {
        congViecs = congViecs.filter(function (congViec) {
            return congViec.id !== id;
        });
        capNhatDanhSach();
        return;
    }

    const congViec = congViecs.find(function (item) {
        return item.id === id;
    });
    if (!congViec) return;

    congViec.done = !congViec.done;
    capNhatDanhSach();
});

capNhatDanhSach();
