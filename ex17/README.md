# Bài 17: Kiểm tra dữ liệu biểu mẫu

Bài tập thực hành kiểm tra biểu mẫu đăng ký bằng JavaScript phía trình duyệt.
Trang gồm các trường họ tên, email, mật khẩu và xác nhận mật khẩu.

## Quy tắc kiểm tra

- Họ và tên không được để trống và phải có ít nhất 2 ký tự.
- Email phải có định dạng hợp lệ, gồm tên người dùng và tên miền.
- Mật khẩu phải có ít nhất 6 ký tự.
- Xác nhận mật khẩu phải được nhập và khớp với mật khẩu.
- Kết quả từng trường được cập nhật khi gõ và khi gửi biểu mẫu.
- Trường sai có viền đỏ, nền hồng nhạt và thông báo lỗi cụ thể.
- Trường hợp lệ có viền xanh và thông báo **Hợp lệ**.

## Cấu trúc thư mục

```text
ex17/
├── README.md
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Cách mở trang

1. Mở thư mục repository trong trình duyệt tệp hoặc VS Code.
2. Mở `ex17/index.html` bằng trình duyệt web.
3. Có thể dùng tiện ích Live Server trong VS Code để chạy trang.
4. Không cần cài thư viện hoặc khởi động backend.

## Công nghệ

- HTML5 tạo biểu mẫu và các trường dữ liệu.
- CSS3 định dạng trạng thái hợp lệ và không hợp lệ theo đề bài.
- JavaScript kiểm tra dữ liệu theo thời gian thực và khi gửi biểu mẫu.
- Không sử dụng ảnh ngoài, theo đúng yêu cầu đề.

