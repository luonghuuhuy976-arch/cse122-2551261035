const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const elNam = document.getElementById("hien-thi-nam");
const elThang = document.getElementById("hien-thi-thang");
const elNgay = document.getElementById("hien-thi-ngay");
const elThu = document.getElementById("hien-thi-thu");
const elLoiChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
  const gio = new Date().getHours();
  if (gio < 12) {
    elLoiChao.textContent = "Chào buổi sáng!";
  } else if (gio < 18) {
    elLoiChao.textContent = "Chào buổi chiều!";
  } else {
    elLoiChao.textContent = "Chào buổi tối!";
  }
}

function vietHoaChuDau(chuoi) {
  if (!chuoi) return "";
  return chuoi.charAt(0).toUpperCase() + chuoi.slice(1);
}

function capNhatToLich(ngay, thang, nam) {
  const dateObj = new Date(nam, thang - 1, ngay);

  if (
    dateObj.getFullYear() !== nam ||
    dateObj.getMonth() !== thang - 1 ||
    dateObj.getDate() !== ngay
  ) {
    alert("Ngày/Tháng/Năm không hợp lệ. Vui lòng kiểm tra lại!");
    return;
  }

  const tenThu = vietHoaChuDau(dinhDangThu.format(dateObj));

  elNam.textContent = nam;
  elThang.textContent = `Tháng ${thang}`;
  elNgay.textContent = ngay;
  elThu.textContent = tenThu;
}

capNhatLoiChao();
capNhatToLich(
  Number(inputNgay.value),
  Number(inputThang.value),
  Number(inputNam.value)
);

formLich.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = Number(inputNgay.value);
  const thang = Number(inputThang.value);
  const nam = Number(inputNam.value);
  capNhatToLich(ngay, thang, nam);
});