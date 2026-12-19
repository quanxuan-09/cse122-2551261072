# Bài 19: Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

Trang giới thiệu Mũi Né với ảnh minh họa bên trái, tiêu đề vàng đồng và khung nội dung viền nét đứt.

**Tác giả:** quanxuan

## Ảnh demo

![Giao diện demo bài 19](screenshots/demo.svg)

Ảnh SVG minh họa bố cục trang.

## Yêu cầu đã thực hiện

- Bố cục hai cột với cột ảnh rộng 300px và cột nội dung co giãn.
- Tiêu đề màu `#C9A227`, cỡ 28px, có bóng đổ kép.
- Khung văn bản có viền cam `2px dashed #E07B00`, bo góc 8px và làm nổi bật từ khóa địa danh.
- Ảnh được bo góc 8px và có `box-shadow`.
- Ảnh gốc `Anh/Bai19/muine.jpg` không có trong thư mục đề bài; ảnh phong cảnh `images/1-vinh-ha-long.jpg` được lấy từ `ex11/images/` làm ảnh minh họa có sẵn.

## Cấu trúc

```text
ex19/
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
    └── 1-vinh-ha-long.jpg
└── screenshots/
    └── demo.svg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code. Không cần cài thư viện hay chạy backend.

## Công nghệ

- HTML5 và CSS Grid.
- CSS `text-shadow`, `box-shadow`, viền dashed và media query.
