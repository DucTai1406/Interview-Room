# Phòng Phỏng Vấn Tuyển Dụng — Pixel Art RPG

Web phỏng vấn tương tác phong cách **Pixel Art RPG** với bảng màu **Xanh Pastel & Xanh Pastel Đậm**, thiết kế **ưu tiên cho điện thoại (Mobile-First)**, chạy thuần 100% bằng `HTML + CSS + JavaScript` (không cần cài đặt công cụ build, đưa thẳng lên **GitHub Pages**).

## Tính năng chính
- **15 câu hỏi tình huống thực tế:** Các phương án trả lời (`3 – 2 – 1 điểm`) đều hợp lý và lịch sự để tạo sự phân vân thực tế khi lựa chọn.
- **Bong bóng biểu tượng đang nói:** Câu hỏi nằm gọn bên trong bong bóng lời thoại có đuôi trỏ thẳng xuống Nhà tuyển dụng, kèm biểu tượng sóng âm đang nói và miệng mấp máy.
- **Tối ưu cho điện thoại:** Toàn bộ khung cảnh nhân vật, bong bóng câu hỏi, đồng hồ 60 giây và 3 phương án hiển thị gọn gàng trên màn hình dọc; gõ tên không bị tự động phóng to lệch khung.
- **Đếm ngược 60 giây/câu:** Hết giờ chưa chọn phương án tự động tính **0 điểm**.
- **Chấm điểm ẩn & Chống chơi lại:** Cuối buổi mới công bố tổng điểm (`/ 45 điểm`), xếp loại **Đậu / Cân nhắc / Trượt**, bảng điểm 15 câu, xuất ảnh kết quả **PNG khổ dọc**, và khóa thi lại bằng `localStorage` + `IndexedDB`.

## Cách tự sửa câu hỏi & đáp án
Mở file `data/questions.js` bằng bất kỳ trình soạn thảo nào hoặc sửa trực tiếp trên GitHub:
- Chỉnh sửa mảng `questions` (mỗi câu có 3 đáp án ứng với `score: 3`, `score: 2`, `score: 1` và `reaction: "happy" | "thinking" | "serious"`).
- Đổi `DEV_ALLOW_REPLAY: true` nếu bạn đang kiểm thử trên máy và muốn hiện nút chơi thử lại (nhớ trả về `false` trước khi đẩy lên GitHub).
