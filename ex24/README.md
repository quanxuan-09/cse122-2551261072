# Bài 24: Bảng giá dịch vụ

Trang bảng giá ba gói khoá học với gói Pro nổi bật ở giữa.

## Ảnh demo

![Giao diện demo bài 24](screenshots/demo.svg)

## Yêu cầu đã thực hiện

- Ba thẻ Starter, Pro và Team hiển thị trong lưới `repeat(3, 1fr)`.
- Gói Pro có viền chàm `2px solid #4f46e5`, dịch lên `10px` và đổ bóng màu chàm.
- Danh sách quyền lợi dùng `flex: 1` để các nút bấm thẳng hàng ở đáy thẻ.
- Màn hình tối đa `768px` chuyển sang một cột và bỏ hiệu ứng nâng gói Pro.
- Không sử dụng Bootstrap hoặc tài nguyên hình ảnh ngoài.

## Cấu trúc

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── screenshots/
    └── demo.svg
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.
