# Lop 6 Learning — chạy trên Windows / VS Code

Website sử dụng máy chủ Node.js để đăng nhập, phân quyền và bảo vệ tài liệu.

## Cách chạy nhanh trên Windows

1. Cài Node.js 18 trở lên: https://nodejs.org/
2. Giải nén ZIP.
3. Mở thư mục `lop6-learning-v2` vừa giải nén.
4. Nhấp đúp `START.bat`.
5. Trình duyệt mở tại `http://localhost:8080`. Không mở `index.html` bằng cách nhấp đúp.

Có thể chạy thủ công trong VS Code: mở Terminal tại thư mục dự án và chạy `npm start`, sau đó truy cập `http://localhost:8080`.

## Tài khoản được thiết lập sẵn

Máy chủ tự tạo hai tài khoản khi khởi động lần đầu; mật khẩu được lưu dưới dạng băm scrypt trong `data/database.json`.

- Người dùng: `6H ON TOP`
- Admin: `ADMINNGUYENNHUPHONG`

Mật khẩu được cung cấp riêng cho chủ dự án. Không chia sẻ tài khoản Admin.

## Quyền truy cập

| Chức năng | Chưa đăng nhập | Người dùng | Admin |
|---|---:|---:|---:|
| Xem tài liệu | Không | Có | Có |
| Tải tài liệu | Không | Có | Có |
| Thêm file | Không | Không | Có |
| Xóa file chung | Không | Không | Có |

Máy chủ xác thực session ở API. Endpoint tải file `/api/files/:id` yêu cầu đăng nhập; thư mục `uploads/` không được phục vụ công khai. Các API thêm/xóa file kiểm tra vai trò Admin ở máy chủ.

## Lưu ý triển khai

- `npm run check` kiểm tra cú pháp JavaScript.
- `npm start` chạy website đầy đủ tại cổng 8080.
- Không dùng `npm run preview` cho đăng nhập; đây chỉ là máy chủ xem giao diện tĩnh.
- GitHub Pages không chạy được Node.js. Muốn triển khai online có đăng nhập và bảo vệ file, cần host `server.js` trên dịch vụ hỗ trợ Node.js và cấu hình `FRONTEND_ORIGIN`, `LEARNING_API_BASE` cùng cookie HTTPS phù hợp. Không đưa file riêng tư vào thư mục public của GitHub Pages.


## Khắc phục trường hợp đăng nhập xong vẫn hiện trang khách

Bản cập nhật này áp dụng trạng thái tài khoản ngay khi máy chủ xác nhận đăng nhập thành công; nếu bước tải dữ liệu ban đầu gặp lỗi tạm thời, giao diện không tự quay về trạng thái khách. Bộ nhớ đệm trình duyệt cũng được nâng phiên bản để tải lại app.js mới. Sau khi thay bản ZIP, hãy dừng máy chủ cũ (Ctrl+C), giải nén bản mới và chạy lại START.bat. Nếu trình duyệt vẫn giữ bản cũ, nhấn Ctrl+Shift+R tại http://localhost:8080.
