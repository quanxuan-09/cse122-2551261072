# Bài 18: Bài viết “Bông điên điển” và danh sách ẩm thực 2 cột

Trang giới thiệu món ăn mùa nước nổi với bố cục bài viết hai cột và hộp danh sách đặc sản miền Nam.

**Tác giả:** quanxuan

## Ảnh demo

![Giao diện demo bài 18](screenshots/demo.svg)

Ảnh SVG minh họa bố cục trang.

## Yêu cầu đã thực hiện

- Tiêu đề “Bông điên điển” và phụ đề “Món ngon mùa nước nổi” dùng màu `#E65100`; phụ đề nhỏ hơn và nét thường.
- Bài viết dùng lưới hai cột theo tỷ lệ `2fr 1fr`, có hai đoạn văn và ảnh minh họa bo góc 8px.
- Chữ cái đầu của đoạn văn thứ nhất có kiểu drop cap màu cam, cỡ 3rem.
- Hộp “Hương vị miền Nam” có viền xanh `#2E7D32`, nền `#f4fbf4` và danh sách bảy món chia hai cột.
- Ảnh gốc `Anh/Bai18/Diendien.jpg` không có trong thư mục đề bài; ảnh ẩm thực `images/Am_thuc.jpg` được lấy từ `ex08/images/` làm ảnh minh họa có sẵn.

## Cấu trúc

```text
ex18/
├── README.md
├── index.html
├── css/
│   └── style.css
├── images/
    └── Am_thuc.jpg
└── screenshots/
    └── demo.svg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code. Không cần cài thư viện hay chạy backend.

## Công nghệ

- HTML5, CSS Grid, pseudo-element `::first-letter` và CSS columns.
- Không sử dụng JavaScript hoặc tài nguyên bên ngoài.
