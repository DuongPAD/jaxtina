# 07. Assignment & Assessment Modules

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Assignment & Assessment` từ mức scope nghiệp vụ sang mức `module con / epic` để phục vụ estimate.

Đây là lớp trung gian giữa:

- Scope nghiệp vụ tổng quan
- Task chi tiết theo Design / Frontend / Backend / Testing

## 2. Nguyên tắc bóc module

Module được chia theo 3 tiêu chí:

- Có ý nghĩa nghiệp vụ rõ ràng
- Có thể map sang Student App, Teacher Portal, Core System
- Có thể estimate tương đối độc lập

## 3. Cấu trúc module tổng thể

Khối `Assignment & Assessment` nên được chia thành 8 module con:

1. Assignment Definition & Configuration
2. Assignment Distribution
3. Student Assignment Inbox & Detail
4. Submission Handling
5. Quiz Engine
6. Manual Grading & Feedback
7. Result Publication & Progress Update
8. Assignment Monitoring & Operations

## 4. Chi tiết từng module

### Module 1. Assignment Definition & Configuration

Mục tiêu:

- Cho phép giáo viên hoặc người vận hành tạo bài tập và cấu hình bài tập.

Phạm vi chính:

- Tạo assignment
- Chọn loại assignment
- Thiết lập tiêu đề, mô tả, hướng dẫn
- Thiết lập deadline
- Thiết lập rule nộp bài
- Thiết lập thang điểm
- Gắn rubric nếu có
- Đính kèm tài liệu hoặc câu hỏi

Thuộc hệ thống nào:

- Teacher Portal
- Core System

### Module 2. Assignment Distribution

Mục tiêu:

- Gán bài tập cho đúng lớp, đúng học viên, đúng thời điểm.

Phạm vi chính:

- Gán cho lớp hoặc nhóm học viên
- Publish assignment
- Thiết lập thời gian mở/đóng
- Gửi thông báo khi giao bài
- Quản lý trạng thái published / unpublished

Thuộc hệ thống nào:

- Teacher Portal
- Core System
- Notification service

### Module 3. Student Assignment Inbox & Detail

Mục tiêu:

- Học viên nhìn thấy bài tập được giao và hiểu mình phải làm gì.

Phạm vi chính:

- Danh sách bài tập
- Filter theo trạng thái
- Xem chi tiết bài tập
- Xem deadline
- Xem tài liệu đính kèm
- Xem trạng thái đã nộp / chưa nộp / quá hạn

Thuộc hệ thống nào:

- Student App
- Core System

### Module 4. Submission Handling

Mục tiêu:

- Xử lý toàn bộ luồng nộp bài của học viên.

Phạm vi chính:

- Nộp text
- Upload file
- Upload audio/video
- Lưu bản nháp nếu có
- Nộp chính thức
- Nộp lại nếu được cho phép
- Ghi nhận timestamp
- Validate file/format/size
- Ghi nhận trạng thái submission

Thuộc hệ thống nào:

- Student App
- Core System
- File/media service

### Module 5. Quiz Engine

Mục tiêu:

- Hỗ trợ các bài tập dạng trắc nghiệm hoặc test có thể auto-grade.

Phạm vi chính:

- Render câu hỏi
- Chọn đáp án
- Điều hướng giữa các câu
- Nộp bài quiz
- Auto-grade
- Tính điểm
- Lưu attempt
- Giới hạn thời gian nếu có

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Core System

### Module 6. Manual Grading & Feedback

Mục tiêu:

- Cho phép giáo viên chấm bài thủ công và trả feedback.

Phạm vi chính:

- Danh sách bài nộp
- Xem chi tiết submission
- Chấm điểm
- Chấm theo rubric
- Feedback text
- Feedback file/audio nếu có
- Lưu draft grading
- Publish kết quả

Thuộc hệ thống nào:

- Teacher Portal
- Core System

### Module 7. Result Publication & Progress Update

Mục tiêu:

- Sau khi chấm xong, học viên nhận kết quả và hệ thống cập nhật tiến độ.

Phạm vi chính:

- Publish score/result
- Học viên xem điểm
- Học viên xem feedback
- Cập nhật completion status
- Cập nhật progress metric
- Ghi nhận dữ liệu cho dashboard

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Core System
- Reporting layer

### Module 8. Assignment Monitoring & Operations

Mục tiêu:

- Cho học vụ và quản lý theo dõi việc giao bài, nộp bài, chấm bài.

Phạm vi chính:

- Theo dõi bài đã giao
- Theo dõi overdue submission
- Theo dõi bài chưa chấm
- Theo dõi grading turnaround time
- Theo dõi completion rate theo lớp
- Export dữ liệu nếu cần

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System
- Reporting layer

## 5. Mapping theo vai trò sản phẩm

### Student App

Các module liên quan trực tiếp:

- Module 3. Student Assignment Inbox & Detail
- Module 4. Submission Handling
- Module 5. Quiz Engine
- Module 7. Result Publication & Progress Update

### Teacher Portal

Các module liên quan trực tiếp:

- Module 1. Assignment Definition & Configuration
- Module 2. Assignment Distribution
- Module 5. Quiz Engine
- Module 6. Manual Grading & Feedback
- Module 7. Result Publication & Progress Update

### Manager / Academic Portal

Các module liên quan trực tiếp:

- Module 8. Assignment Monitoring & Operations

### Core System / Shared Services

Các module liên quan trực tiếp:

- Module 1 đến Module 8

## 6. Phụ thuộc quan trọng giữa các module

- Module 1 là tiền đề cho Module 2.
- Module 2 là tiền đề để Module 3 hiển thị đúng cho học viên.
- Module 4 và Module 5 là hai nhánh chính của luồng làm bài.
- Module 6 chỉ bắt đầu khi Module 4 hoặc Module 5 đã có kết quả nộp bài.
- Module 7 phụ thuộc vào Module 5 hoặc Module 6.
- Module 8 phụ thuộc dữ liệu sinh ra từ toàn bộ các module trước.

## 7. Độ phức tạp tương đối sơ bộ

Đây là đánh giá tương đối để chuẩn bị cho bước estimate tiếp theo:

| Module | Độ phức tạp sơ bộ | Ghi chú |
|---|---|---|
| Assignment Definition & Configuration | M | Nhiều rule cấu hình nhưng khá chuẩn |
| Assignment Distribution | M | Liên quan publish, target class, notification |
| Student Assignment Inbox & Detail | M | Giao diện chuẩn nhưng cần rõ trạng thái |
| Submission Handling | L | Có file, trạng thái, resubmission, validation |
| Quiz Engine | L | Có attempt, auto-grade, timer, question flow |
| Manual Grading & Feedback | L | Nhiều nghiệp vụ, đặc biệt writing/speaking |
| Result Publication & Progress Update | M | Liên quan trạng thái, metric, reporting |
| Assignment Monitoring & Operations | M/L | Phụ thuộc độ sâu của dashboard và reporting |

## 8. Kết luận ở bước hiện tại

Đã bóc `Assignment & Assessment` thành 8 module con đủ rõ để sang bước breakdown theo discipline.

Kết luận chính:

- Đây là mức phân rã phù hợp để estimate.
- Có thể map rõ từng module sang Student App, Teacher Portal, Manager Portal và Core System.
- Có thể bắt đầu breakdown từng module theo Design / Frontend / Backend / Testing.

## 9. Bước tiếp theo

Bước tiếp theo nên là:

- Chọn từng module và bóc theo:
  - Design
  - Frontend
  - Backend
  - Testing

Tài liệu liên quan:

- [Assignment & Assessment scope](./06_assignment-assessment-scope.md)
- [Tracking and next steps](../00_tracking-and-next-steps.md)
