# Bài 25: Trang du lịch với Bootstrap 6

Trang giới thiệu điểm đến du lịch sử dụng Navbar, Drawer, Grid 12 cột và Card của Bootstrap 6.0.0-alpha.2.

## Ảnh demo

![Giao diện demo bài 25](screenshots/demo.svg)

## Yêu cầu đã thực hiện

- Thanh điều hướng Bootstrap 6 (`lg:navbar-expand`, `data-bs-theme="dark"`) gồm thương hiệu `CSE.TLU Travel` và 3 mục: Trang chủ, Điểm đến, Liên hệ.
- Menu di động sử dụng component Drawer (`<dialog class="drawer drawer-end" id="menu">`).
- Phần giới thiệu sử dụng khung nổi với tiêu đề và mô tả.
- Ba địa danh Vịnh Hạ Long, Thác Bản Giốc và Đỉnh Fansipan hiển thị trong lưới 3 cột (`row g-7`, `md:col-4`).
- Card có ảnh (kèm `width`/`height`), tiêu đề, mô tả và nút xem thêm (`btn-outline theme-primary`).
- JavaScript (`js/script.js`) xử lý đóng drawer khi chọn mục điều hướng.
- Footer chuẩn Bootstrap 6: `© 2026 CSE.TLU - Bootstrap 6`.

## Cấu trúc

```text
ex25/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── screenshots/
    └── demo.svg
```

## Cài đặt & Cách chạy

```bash
git clone https://github.com/quanxuan-09/cse122-2551261072.git
cd cse122-2551261072/ex25
```

Mở tệp `index.html` bằng trình duyệt hoặc chạy bằng **Live Server** trong VS Code.

## Tác giả

- Mã sinh viên: `2551261072`
- Repository: `https://github.com/quanxuan-09/cse122-2551261072`
