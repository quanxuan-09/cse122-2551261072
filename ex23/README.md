# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Thư viện sáu ảnh danh thắng Việt Nam hiển thị trên lưới responsive ba cột.

**Tác giả:** quanxuan

## Ảnh demo

![Giao diện demo bài 23](screenshots/demo.svg)

Ảnh SVG minh họa thư viện ảnh và các lớp phủ chú thích.

## Yêu cầu đã thực hiện

- Mỗi ô ảnh `.o-anh` cao 180px, bo góc 12px, có bóng đổ và cắt phần ảnh tràn bằng `overflow: hidden`.
- Ảnh dùng `object-fit: cover`; khi rê chuột ảnh phóng to mượt với `transform: scale(1.12)`.
- Lớp phủ `.lop-phu` đặt ở đáy ảnh và dùng gradient để làm rõ tên địa danh.
- Lưới chuyển từ ba cột sang hai cột và một cột ở màn hình nhỏ.
- Sáu ảnh được sao chép từ tài nguyên danh thắng đã có trong `ex11/images/`.

## Cấu trúc

```text
ex23/
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-dbs-cuu-long.jpg
    └── 6-phong-nha.jpg
└── screenshots/
    └── demo.svg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code. Không cần cài thư viện hay chạy backend.

## Công nghệ

- HTML5 semantic, CSS Grid, `object-fit`, `overflow`, transform và gradient.
