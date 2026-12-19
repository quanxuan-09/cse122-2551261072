# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables và JavaScript

Trang minh họa hai chủ đề màu và nút gạt để chuyển đổi giữa chế độ sáng, tối.

**Tác giả:** quanxuan

## Ảnh demo

![Giao diện demo bài 22](screenshots/demo.svg)

Ảnh SVG minh họa bảng màu sáng/tối và nút gạt.

## Yêu cầu đã thực hiện

- Khai báo các biến `--nen`, `--chu`, `--the`, `--vien` và `--nhan` trong `:root`.
- Ghi đè bảng màu trong `body.toi` theo đúng giá trị đề bài.
- Thanh đầu trang có tiêu đề “Chế độ Tối / Sáng” và công tắc hình viên thuốc kích thước 64px × 32px.
- JavaScript đổi class `toi`, cập nhật trạng thái `aria-checked` và nhãn truy cập khi bấm công tắc.
- Các vùng nội dung chuyển màu mượt bằng CSS `transition`; không dùng ảnh ngoài.

## Cấu trúc

```text
ex22/
├── README.md
├── index.html
├── css/
│   └── style.css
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

- HTML5, CSS Custom Properties, CSS transitions và JavaScript thuần.
