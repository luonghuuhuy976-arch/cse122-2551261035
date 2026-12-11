const phepTinh = document.getElementById("phep-tinh");
const ketQua = document.getElementById("ket-qua");
const cacNut = document.querySelectorAll(".nut");

let bieuThuc = "";

cacNut.forEach(function (nut) {
    nut.addEventListener("click", function () {
        const giaTri = nut.getAttribute("data-value");

        if (giaTri === "AC") {
            bieuThuc = "";
            phepTinh.textContent = "";
            ketQua.textContent = "0";
        } else if (giaTri === "=") {
            tinhToan();
        } else {
            bieuThuc += giaTri;
            phepTinh.textContent = bieuThuc
                .replace(/\*/g, " × ")
                .replace(/\//g, " ÷ ")
                .replace(/\+/g, " + ")
                .replace(/-/g, " − ");

            ketQua.textContent = "";
        }
    });
});

function tinhToan() {
    try {
        if (bieuThuc === "") {
            ketQua.textContent = "0";
            return;
        }

        if (!/^[0-9+\-*/().% ]+$/.test(bieuThuc)) {
            ketQua.textContent = "Lỗi";
            return;
        }

        let ketQuaTinh = Function("return " + bieuThuc)();

        if (!Number.isFinite(ketQuaTinh)) {
            ketQua.textContent = "Lỗi";
            return;
        }

        ketQuaTinh = Number(ketQuaTinh.toFixed(10));
        ketQua.textContent = ketQuaTinh;
        bieuThuc = ketQuaTinh.toString();
    } catch (error) {
        ketQua.textContent = "Lỗi";
    }
}