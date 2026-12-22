Bài tập HTML và CSS
Mô tả
Kho mã nguồn gồm các bài thực hành HTML và CSS, được tổ chức theo các thư mục ex.

Cài đặt
Tải hoặc clone repository về máy:
git clone https://github.com/DongNP-27/cse122-2551261004.git
Mở thư mục dự án bằng Visual Studio Code.
Cài đặt extension Live Server (tác giả: Ritwick Dey) từ mục Extensions (Ctrl + Shift + X) để chạy file HTML với tính năng tự động tải lại trang.
Cách sử dụng
Chạy bằng Live Server (khuyên dùng): Mở file index.html ở thư mục gốc hoặc trong từng thư mục bài tập (ví dụ ex01/index.html), sau đó nhấn Go Live ở thanh trạng thái góc dưới bên phải VS Code (hoặc chuột phải vào file index.html chọn Open with Live Server).
Chạy nhanh bằng dòng lệnh:
npx live-server
Hoặc chạy cho từng bài tập (ví dụ ex18):
cd ex18
npx live-server
(Nếu dùng PowerShell trên Windows bị chặn script, chạy npx.cmd live-server hoặc dùng Git Bash / Command Prompt). Hoặc dùng Python:
python -m http.server 5500
Mở trực tiếp: Mở file /index.html bằng trình duyệt để xem trang. Các file CSS và tài nguyên của từng bài nằm trong thư mục tương ứng.
Nội dung các bài hiện có
ex01: Bài thơ Bốn Mùa.
ex02: Hành trình du lịch Trung Hoa.
ex03: Bài viết giới thiệu Vịnh Hạ Long.
ex04: Bài viết giới thiệu thành phố Đà Nẵng.
ex05: Trang giới thiệu Công ty Hoa tươi Nhân Ái.
ex06: Danh sách các món ngon Hà Nội.
ex07: Trang thông tin khuyến mãi dầu gội Double Rich.
ex08: Trang tin tổng hợp "Ai? Cái gì? Ở đâu?"
ex09: Hồ sơ cá nhân dạng CV với bố cục hai cột.
ex10: Biểu mẫu liên hệ khách hàng.
ex11: Thư viện ảnh Việt Nam với lưới figure / figcaption responsive.
ex12: Trang lịch Vạn Niên, hiển thị thứ trong tuần và kiểm tra ngày hợp lệ.
ex13: Đồng hồ điện tử hiển thị thời gian thực bằng chữ số GIF và lời chào theo buổi.
ex14: Trang 6 kỳ quan thiên nhiên Việt Nam hiển thị danh sách bằng JavaScript.
ex15: Máy tính bỏ túi với giao diện bàn phím và xử lý phép tính bằng JavaScript.
ex16: Ứng dụng danh sách việc cần làm (To-do list) bằng JavaScript.
ex17: Biểu mẫu đăng ký tài khoản với kiểm tra dữ liệu đầu vào bằng JavaScript.
ex18: Trang bài viết giới thiệu "Bông điên điển – Món ngon mùa nước nổi".
ex19: Trang bài viết giới thiệu "Mũi Né – Huyền bí và quyến rũ".
ex20: Trang minh họa hiệu ứng ảnh với CSS3.
ex21: Trang hệ thống bài tập Lập trình Web.
ex22: Trang minh họa chế độ Tối / Sáng (Dark / Light Theme) bằng CSS Variables và JavaScript.
ex23: Thư viện ảnh với hiệu ứng Hover.
ex24: Trang bảng giá khoá học.
Cấu trúc thư mục hiện có
cse122-2551261004/
├── ex01/
│   ├── css/
│   │   └── style.css
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex02/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── greatwall.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex03/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── vinh-ha-long.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex04/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── da-nang.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex05/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── Rose.gif
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex06/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── Bat.gif
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex07/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── DoubleRich.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex08/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── Am_thuc.jpg
│   │   ├── Nhac_dan_ca.jpg
│   │   ├── Suc_khoe_03.jpg
│   │   ├── comtrua.jpg
│   │   ├── nhac_thieu_nhi.jpg
│   │   ├── nosmoke.jpg
│   │   └── traucau.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex09/
│   ├── css/
│   │   └── style.css
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex10/
│   ├── css/
│   │   └── style.css
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex11/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── 1-vinh-ha-long.jpg
│   │   ├── 2-son-doong.jpg
│   │   ├── 3-thac-ban-gioc.jpg
│   │   ├── 4-fansipan.jpg
│   │   ├── 5-mekong.jpg
│   │   └── 6-phong-nha.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex12/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── Nen.gif
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex13/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── 00.gif - 09.gif
│   │   └── haicham.gif
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex14/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── 1-vinh-ha-long.jpg
│   │   ├── 2-son-doong.jpg
│   │   ├── 3-thac-ban-gioc.jpg
│   │   ├── 4-fansipan.jpg
│   │   ├── 5-mekong.jpg
│   │   └── 6-phong-nha.jpg
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex15/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex16/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex17/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex18/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── Diendien.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex19/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── muine.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex20/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── hoahong.gif
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex21/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── LogoTT.gif
│   │   ├── Nen_banner.jpg
│   │   ├── Qcao01.gif
│   │   └── Qcao02.gif
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex22/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex23/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   ├── 1-vinh-ha-long.jpg
│   │   ├── 2-son-doong.jpg
│   │   ├── 3-thac-ban-gioc.jpg
│   │   ├── 4-fansipan.jpg
│   │   ├── 5-mekong.jpg
│   │   └── 6-phong-nha.jpg
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── ex24/
│   ├── css/
│   │   └── style.css
│   ├── .gitignore
│   ├── index.html
│   └── README.md
├── .gitignore
└── README.md
