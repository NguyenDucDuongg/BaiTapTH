# TH02 - DuongCourseApp

## Giới thiệu
DuongCourseApp là ứng dụng React Native sử dụng REST API để tải và hiển thị danh sách khóa học mẫu. Ứng dụng hỗ trợ tìm kiếm và xử lý lỗi khi mất kết nối Internet.

## Công nghệ sử dụng
- React Native
- Expo Snack
- JavaScript
- REST API (JSONPlaceholder)
- useState, useEffect
- Fetch API

## Chức năng
- Tải danh sách dữ liệu từ REST API.
- Hiển thị danh sách 20 khóa học mẫu.
- Tìm kiếm khóa học theo tên.
- Hiển thị trạng thái đang tải dữ liệu.
- Thông báo khi tải dữ liệu thành công hoặc thất bại.
- Có nút tải lại khi gặp lỗi kết nối.

## Cấu trúc thư mục
```text
DuongCourseApp/
├── App.js
├── components/
│   └── CourseCard.js
└── screens/
    └── HomeScreen.js
```

## API sử dụng
https://jsonplaceholder.typicode.com/posts

Dữ liệu bài viết từ API được chuyển thành danh sách khóa học mẫu để phục vụ thực hành.

## Hướng dẫn kiểm thử
1. Mở ứng dụng trên Expo Go.
2. Kiểm tra danh sách khóa học được tải từ API.
3. Nhập tên khóa học vào ô tìm kiếm.
4. Tắt Internet và nhấn nút tải lại để kiểm tra thông báo lỗi.
5. Bật lại Internet và nhấn tải lại để kiểm tra khả năng kết nối.

## Bài thực hành
TH02 – Ứng dụng danh sách khóa học sử dụng REST API.
