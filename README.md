# TH03 — Ứng dụng quản lý công việc lưu SQLite cục bộ

## 1. Giới thiệu
Ứng dụng quản lý công việc được xây dựng bằng React Native và Expo. Dữ liệu được lưu trữ cục bộ bằng SQLite.

## 2. Công nghệ sử dụng
- React Native
- Expo
- JavaScript
- SQLite (`expo-sqlite`)

## 3. Chức năng
- Thêm công việc.
- Hiển thị danh sách công việc.
- Chỉnh sửa công việc.
- Xóa công việc.
- Đánh dấu hoàn thành hoặc chưa hoàn thành.
- Tìm kiếm công việc.
- Lọc công việc theo trạng thái.
- Thống kê tổng số công việc, đang làm và hoàn thành.
- Lưu dữ liệu bằng SQLite sau khi đóng và mở lại ứng dụng.

## 4. Cấu trúc dự án
```text
th03-task-sqlite/
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
└── src/
    ├── db/
    │   └── tasksDb.js
    └── components/
        └── TaskRow.js
```

## 5. Cài đặt và chạy dự án

```bash
npm install
npx expo start
```

Nếu chạy trên iPhone bằng Expo Go và cần kết nối tunnel:

```bash
npx expo start --tunnel
```

Mở Expo Go trên điện thoại và quét mã QR để chạy ứng dụng.

## 6. Cơ sở dữ liệu
Tên database: `tasks.db`

Bảng `tasks` gồm:
- `id`: Mã công việc.
- `title`: Tên công việc.
- `completed`: Trạng thái hoàn thành.
- `created_at`: Thời gian tạo.

## 7. Giao diện ứng dụng

Các hình ảnh nằm trong thư mục screenshots.
