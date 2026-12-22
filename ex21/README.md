# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

Trang cổng thông tin chia nội dung thành banner, menu điều hướng, nội dung chính và vùng quảng bá.

**Tác giả:** quanxuan

## Ảnh demo

![Giao diện demo bài 21](screenshots/demo.svg)

Ảnh SVG minh họa bố cục cổng thông tin.

## Yêu cầu đã thực hiện

- Dùng `grid-template-areas` để định nghĩa bản đồ `banner`, `menu`, `main` và `qc`.
- Banner đỏ hiển thị tên “Hệ thống bài tập Lập trình Web”.
- Menu dọc rộng 200px có bốn liên kết theo đề bài.
- Nội dung chính có bốn mục học tập; cột phải có hai thẻ quảng bá.
- CSS Grid chuyển sang hai cột ở màn hình vừa và một cột ở màn hình nhỏ.
- Các ảnh gốc `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif` và `Qcao02.gif` không có trong thư mục đề bài; logo và banner được dựng bằng CSS, hai thẻ quảng bá dùng ảnh SVG minh họa trong `images/`.

## Cấu trúc

```text
ex21/
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── practice.svg
│   └── responsive.svg
└── screenshots/
    └── demo.svg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code. Không cần cài thư viện hay chạy backend.

## Công nghệ

- HTML5 semantic, CSS Grid Areas, gradient và media query.
