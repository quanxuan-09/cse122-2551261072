const congGat = document.querySelector('.cong-gat');

congGat.addEventListener('click', function () {
    const dangBat = congGat.getAttribute('aria-checked') === 'true';
    const batCheDoToi = !dangBat;

    document.body.classList.toggle('toi', batCheDoToi);
    congGat.setAttribute('aria-checked', String(batCheDoToi));
    congGat.setAttribute('aria-label', batCheDoToi ? 'Tắt chế độ tối' : 'Bật chế độ tối');
});
