# TH03 — Ứng dụng quản lý công việc lưu SQLite cục bộ

## 1. Giới thiệu

Tên bài thực hành: TH03 – Ứng dụng quản lý công việc lưu SQLite cục bộ

Ứng dụng được xây dựng bằng React Native và Expo, sử dụng SQLite để lưu trữ công việc trực tiếp trên thiết bị, cho phép người dùng quản lý danh sách công việc một cách đơn giản và thuận tiện.

## 2. Chức năng
- Thêm công việc.
- Hiển thị danh sách công việc.
- Chỉnh sửa công việc.
- Xóa công việc.
- Đánh dấu hoàn thành hoặc chưa hoàn thành.
- Tìm kiếm công việc.
- Lọc công việc theo trạng thái.
- Thống kê tổng số công việc, đang làm và hoàn thành.
- Lưu dữ liệu bằng SQLite sau khi đóng và mở lại ứng dụng.

## 3. Công nghệ sử dụng
- React Native
- Expo
- JavaScript
- SQLite (`expo-sqlite`)

## 4. Cài đặt và chạy dự án

```bash
npm install
npx expo start
```

Nếu chạy trên iPhone bằng Expo Go và cần kết nối tunnel:

```bash
npx expo start --tunnel
```

Mở Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

## 5. Cách kiểm thử và kết quả

| STT | Chức năng kiểm thử | Kết quả |
|---|---|---|
| 1 | Thêm công việc mới | Thành công |
| 2 | Hiển thị danh sách công việc | Thành công |
| 3 | Chỉnh sửa công việc | Thành công |
| 4 | Xóa công việc | Thành công |
| 5 | Đánh dấu hoàn thành | Thành công |
| 6 | Tìm kiếm công việc | Thành công |
| 7 | Lọc theo trạng thái | Thành công |
| 8 | Đóng và mở lại ứng dụng để kiểm tra dữ liệu SQLite | Thành công |

## 6. Ghi chú thực hành với PLAI

Trong quá trình thực hiện bài thực hành, em gặp vấn đề về giao diện bị dịch chuyển khi bàn phím xuất hiện trong lúc nhập nội dung công việc.

Sau khi hỏi PLAI và nhận được gợi ý, em đã kiểm tra lại cách sử dụng `FlatList`, điều chỉnh các thành phần header, empty state và footer để giao diện hoạt động ổn định hơn khi bàn phím hiển thị.

Qua bài thực hành, em hiểu rõ hơn cách sử dụng React Native, Expo và SQLite để xây dựng ứng dụng có khả năng lưu trữ dữ liệu cục bộ và thực hiện các thao tác CRUD.

## 7. Hình ảnh minh họa

Các ảnh chụp màn hình ứng dụng được lưu trong thư mục `screenshots/`.

| Hình ảnh | Nội dung |
|---|---|
| `01-home.png` | Màn hình danh sách công việc |
| `02-add-task.png` | Màn hình thêm công việc |
| `03-edit-task.png` | Màn hình chỉnh sửa công việc |
| `04-completed-task.png` | Màn hình công việc đã hoàn thành |
| `05-delete-confirm.png` | Hộp thoại xác nhận xóa |
