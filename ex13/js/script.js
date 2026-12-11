
function hienThiSo(id1, id2, so) {
    let hangChuc = Math.floor(so / 10);
    let hangDonVi = so % 10;

    document.getElementById(id1).src = "images/0" + hangChuc + ".gif";
    document.getElementById(id2).src = "images/0" + hangDonVi + ".gif";
}

function capNhat() {
    let ngayGio = new Date();

    let gio = ngayGio.getHours();
    let phut = ngayGio.getMinutes();
    let giay = ngayGio.getSeconds();

    hienThiSo("gio1", "gio2", gio);
    hienThiSo("phut1", "phut2", phut);
    hienThiSo("giay1", "giay2", giay);

    let loiChao = document.getElementById("loichao");

    if (gio >= 5 && gio < 12) {
        loiChao.innerHTML = "Chào buổi sáng";
    } else if (gio >= 12 && gio < 18) {
        loiChao.innerHTML = "Chào buổi chiều";
    } else {
        loiChao.innerHTML = "Chào buổi tối";
    }
}

capNhat();

setInterval(capNhat, 1000);
