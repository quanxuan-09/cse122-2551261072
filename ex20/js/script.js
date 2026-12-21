const anhHieuUng = document.getElementById('anh-hieu-ung');
const cacNutHieuUng = document.querySelectorAll('.nut-hieu-ung');

cacNutHieuUng.forEach(function (nut) {
    nut.addEventListener('click', function () {
        const hieuUng = nut.dataset.effect;

        anhHieuUng.dataset.effect = hieuUng;

        cacNutHieuUng.forEach(function (nutKhac) {
            const dangChon = nutKhac === nut;
            nutKhac.classList.toggle('dang-chon', dangChon);
            nutKhac.setAttribute('aria-pressed', String(dangChon));
        });
    });
});
