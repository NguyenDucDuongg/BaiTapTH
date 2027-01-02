# DuongTaskApp

## Giới thiệu
DuongTaskApp là ứng dụng quản lý công việc được xây dựng bằng React Native và SQLite. Ứng dụng cho phép người dùng thêm, sửa, xóa và tìm kiếm công việc. Dữ liệu được lưu trực tiếp trên thiết bị.

## Công nghệ sử dụng
- React Native
- Expo
- JavaScript
- SQLite (expo-sqlite)
- useState, useEffect

## Chức năng
- Thêm công việc mới.
- Chỉnh sửa thông tin công việc.
- Xóa công việc.
- Hiển thị danh sách công việc.
- Tìm kiếm công việc theo tên.
- Kiểm tra và thông báo khi nhập công việc trùng tên.
- Lưu dữ liệu cục bộ bằng SQLite.
- Giữ dữ liệu sau khi đóng và mở lại ứng dụng.

## Cấu trúc thư mục

```text
DuongTaskApp/
├── App.js
├── database/
│   └── database.js
├── components/
│   └── TaskItem.js
└── screens/
    └── HomeScreen.js
```

## Cài đặt và chạy ứng dụng

1. Truy cập https://snack.expo.dev/
2. Mở dự án DuongTaskApp.
3. Thêm thư viện `expo-sqlite` tương thích với phiên bản Expo đang sử dụng.
4. Tạo các thư mục và file theo cấu trúc dự án.
5. Chạy ứng dụng bằng Expo Go trên thiết bị hỗ trợ.

## Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Thêm công việc | Thêm thành công |
| 2 | Thêm công việc trùng tên | Hiển thị thông báo lỗi |
| 3 | Sửa công việc | Cập nhật thành công |
| 4 | Xóa công việc | Xóa thành công |
| 5 | Tìm kiếm công việc | Hiển thị kết quả phù hợp |
| 6 | Đóng và mở lại ứng dụng | Dữ liệu vẫn được lưu |

## Minh chứng kết quả

- Giao diện danh sách công việc:
<img width="337" height="232" alt="image" src="https://github.com/user-attachments/assets/68b58ff7-e188-4e9c-9af1-65d2d9035ed5" />

- Giao diện thêm công việc:
<img width="342" height="235" alt="image" src="https://github.com/user-attachments/assets/879fe87c-0368-4633-b2a9-6ea85b89d363" />

- Giao diện chỉnh sửa công việc:
<img width="338" height="116" alt="image" src="https://github.com/user-attachments/assets/66599a2e-d7fc-4478-ae19-8493daa371d2" />
