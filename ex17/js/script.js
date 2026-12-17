const formDangKy = document.getElementById('form-dang-ky');
const ketQuaEl = document.getElementById('ket-qua');

const truong = {
    hoTen: {
        input: document.getElementById('ho-ten'),
        thongBao: document.getElementById('tb-ho-ten')
    },
    email: {
        input: document.getElementById('email'),
        thongBao: document.getElementById('tb-email')
    },
    matKhau: {
        input: document.getElementById('mat-khau'),
        thongBao: document.getElementById('tb-mat-khau')
    },
    xacNhan: {
        input: document.getElementById('xac-nhan-mat-khau'),
        thongBao: document.getElementById('tb-xac-nhan')
    }
};

const tenTruong = Object.keys(truong);

function layLoi(ten, giaTri) {
    if (ten === 'hoTen') {
        const tenDaCatKhoangTrang = giaTri.trim();
        if (!tenDaCatKhoangTrang) return 'Vui lòng nhập họ và tên.';
        if (Array.from(tenDaCatKhoangTrang).length < 2) {
            return 'Họ và tên phải có ít nhất 2 ký tự.';
        }
    }

    if (ten === 'email') {
        if (!giaTri.trim()) return 'Vui lòng nhập email.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(giaTri.trim())) {
            return 'Email chưa đúng định dạng (ví dụ: an.nv@tlu.edu.vn).';
        }
    }

    if (ten === 'matKhau') {
        if (!giaTri) return 'Vui lòng nhập mật khẩu.';
        if (Array.from(giaTri).length < 6) {
            return 'Mật khẩu phải có ít nhất 6 ký tự.';
        }
    }

    if (ten === 'xacNhan') {
        if (!giaTri) return 'Vui lòng xác nhận mật khẩu.';
        if (giaTri !== truong.matKhau.input.value) {
            return 'Mật khẩu xác nhận chưa khớp.';
        }
    }

    return '';
}

function kiemTraTruong(ten) {
    const muc = truong[ten];
    const loi = layLoi(ten, muc.input.value);

    muc.input.classList.toggle('loi', Boolean(loi));
    muc.input.classList.toggle('ok', !loi);
    muc.input.setAttribute('aria-invalid', String(Boolean(loi)));
    muc.thongBao.className = loi ? 'tb loi' : 'tb ok';
    muc.thongBao.textContent = loi ? `✗ ${loi}` : '✓ Hợp lệ';

    return !loi;
}

tenTruong.forEach(function (ten) {
    truong[ten].input.addEventListener('input', function () {
        ketQuaEl.textContent = '';
        kiemTraTruong(ten);

        if (ten === 'matKhau' && truong.xacNhan.input.value) {
            kiemTraTruong('xacNhan');
        }
    });
});

formDangKy.addEventListener('submit', function (event) {
    event.preventDefault();
    ketQuaEl.textContent = '';

    const ketQuaKiemTra = tenTruong.map(kiemTraTruong);
    const truongLoi = ketQuaKiemTra.indexOf(false);

    if (truongLoi !== -1) {
        truong[tenTruong[truongLoi]].input.focus();
        return;
    }

    ketQuaEl.textContent = 'Thông tin hợp lệ.';
});
