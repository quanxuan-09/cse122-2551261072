const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const fullName = document.getElementById("hoTen").value;
    const studentId = document.getElementById("maSv").value;
    const className = document.getElementById("lop").value;
    const skill = form.querySelector('input[name="kn"]:checked');

    result.textContent =
        "Đăng ký thành công: " + fullName + " (" + studentId + " - " + className +
        ") | Kỹ năng: " + skill.value;
    result.classList.remove("d-none");
});

form.addEventListener("reset", function () {
    result.textContent = "";
    result.classList.add("d-none");
});
