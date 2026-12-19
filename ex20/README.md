# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter

Trang thử nghiệm 13 hiệu ứng ảnh, chuyển đổi ngay khi chọn nút tương ứng.

**Tác giả:** quanxuan

## Ảnh demo

![Giao diện demo bài 20](screenshots/demo.svg)

Ảnh SVG minh họa giao diện và các nút hiệu ứng.

## Yêu cầu đã thực hiện

- Khung xem ảnh nền `#1c2226`, bo góc 12px, có ảnh hoa và chữ “Special For You” màu vàng ánh kim.
- Có đủ 13 nút: Gray, Xray, Invert, Flip H, Flip V, Glow, Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask và Alpha.
- Gray được chọn mặc định; nút đang chọn đổi nền xanh `#0d6efd`.
- CSS filter/transform, SVG filter `#song` và `transition` áp dụng trực tiếp lên ảnh.
- Tệp đề tham chiếu `Anh/Bai20/hoahong.gif` không có trong thư mục đề bài; trang dùng ảnh hoa hồng `ex05/images/hoa-hong.jpg` có sẵn trong repository, sao chép vào `images/hoa-hong.jpg`.

## Cấu trúc

```text
ex20/
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
│   └── hoa-hong.jpg
├── js/
    └── script.js
└── screenshots/
    └── demo.svg
└── screenshots/
    └── demo.svg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code. Không cần cài thư viện hay chạy backend.

## Công nghệ

- HTML5, CSS3 Filter/Transform, SVG Filter và JavaScript thuần.
