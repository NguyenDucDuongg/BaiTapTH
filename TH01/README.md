# TH01 - NotesApp (Ứng dụng ghi chú đa màn hình)

## 1. Giới thiệu
NotesApp là ứng dụng ghi chú được xây dựng bằng React Native và Expo. Ứng dụng giúp người dùng tạo, xem, chỉnh sửa và xóa các ghi chú cá nhân.

## 2. Công nghệ sử dụng
- React Native
- Expo Snack
- JavaScript
- React Navigation
- AsyncStorage

## 3. Chức năng chính
- Hiển thị danh sách ghi chú.
- Thêm ghi chú mới.
- Xem chi tiết ghi chú.
- Chỉnh sửa tiêu đề và nội dung.
- Xóa ghi chú.
- Lưu dữ liệu trên thiết bị bằng AsyncStorage.

## 4. Cấu trúc thư mục

```text
NotesApp/
├── App.js
├── components/
│   ├── Header.js
│   ├── CustomButton.js
│   └── NoteCard.js
├── screens/
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   └── AddNoteScreen.js
└── navigation/
    └── AppNavigator.js
```

## 5. Hướng dẫn chạy ứng dụng

1. Truy cập Expo Snack:https://snack.expo.dev/@nguyenducduong/th01
2. Kiểm tra các thư viện đã được cài đặt.
. Chạy ứng dụng bằng Expo Go hoặc trình giả lập.

## 6. Hình ảnh minh chứng

### Màn hình danh sách ghi chú
<img width="211" height="332" alt="image" src="https://github.com/user-attachments/assets/0a665b0b-0086-48de-aae1-f401bcc7af1d" />


### Màn hình chi tiết ghi chú
<img width="209" height="335" alt="image" src="https://github.com/user-attachments/assets/770b95fe-9cd0-4a91-b574-9254b26ab18e" />


### Màn hình thêm và chỉnh sửa ghi chú
<img width="208" height="334" alt="image" src="https://github.com/user-attachments/assets/82edb6f4-dace-473d-9fe3-17c9865b13a8" />


### Chức năng xóa ghi chú
<img width="211" height="337" alt="image" src="https://github.com/user-attachments/assets/c5d90a3c-947d-4391-a718-d6f34a52b141" />


## 7. Kết luận

Ứng dụng NotesApp hoàn thành các chức năng cơ bản của một ứng dụng ghi chú đa màn hình. Qua bài thực hành, em đã làm quen với cách xây dựng component tái sử dụng, điều hướng giữa các màn hình và lưu trữ dữ liệu bằng AsyncStorage.
