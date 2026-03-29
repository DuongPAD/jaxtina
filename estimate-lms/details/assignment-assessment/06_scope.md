# 06. Assignment & Assessment Scope

## 1. Mục tiêu tài liệu

Tài liệu này dùng để bóc tách scope nghiệp vụ của `Assignment & Assessment`, là phần cốt lõi của LMS.

Mục tiêu của bước này chưa phải là gán effort, mà là:

- Xác định phạm vi nghiệp vụ cần có
- Xác định actor và trách nhiệm của từng vai trò
- Xác định lifecycle của bài tập
- Xác định các loại bài tập chính
- Xác định boundary giữa Student App, Teacher Portal và Core System

Sau khi tài liệu này đủ rõ, bước tiếp theo mới là bóc thành module con và task estimate.

## 2. Vì sao bắt đầu từ Assignment & Assessment

Đây là phần nên bóc đầu tiên vì:

- Là giá trị cốt lõi của LMS trong bối cảnh Jaxtina
- Chạm đồng thời vào học viên, giáo viên, học vụ và quản lý
- Tạo ra phần lớn effort của frontend, backend và testing
- Quyết định mạnh đến mô hình dữ liệu, phân quyền, file handling và progress tracking

## 3. Mục tiêu nghiệp vụ của khối này

Khối `Assignment & Assessment` cần hỗ trợ được một vòng đời đầy đủ:

- Giáo viên hoặc học vụ tạo bài tập
- Gán bài tập cho lớp hoặc nhóm học viên
- Học viên nhận bài và thực hiện bài
- Học viên nộp bài
- Giáo viên xem bài nộp, chấm điểm, nhận xét
- Học viên nhận feedback và xem kết quả
- Hệ thống cập nhật tiến độ học tập và dữ liệu báo cáo

## 4. Actor chính

### 4.1. Học viên

Các hành động chính:

- Xem danh sách bài tập
- Xem chi tiết bài tập
- Làm bài hoặc chuẩn bị file/audio để nộp
- Nộp bài
- Nộp lại nếu được cho phép
- Xem trạng thái bài làm
- Xem điểm và feedback

### 4.2. Giáo viên

Các hành động chính:

- Tạo bài tập
- Cấu hình loại bài tập
- Gán bài cho lớp
- Thiết lập hạn nộp
- Xem danh sách bài nộp
- Chấm bài
- Ghi feedback
- Trả kết quả

### 4.3. Học vụ / Academic Operations

Các hành động chính:

- Theo dõi việc giao bài và nộp bài
- Kiểm tra lớp nào đang thiếu bài tập hoặc chậm chấm
- Hỗ trợ điều phối vận hành nếu cần

### 4.4. Quản lý / Manager

Các hành động chính:

- Theo dõi hiệu quả học tập ở mức lớp/chương trình
- Theo dõi completion rate, overdue rate, grading turnaround time

### 4.5. Admin / Core System

Các hành động chính:

- Cấu hình loại bài tập
- Quản lý template, rubric, rule hệ thống
- Quản lý quyền truy cập và audit

## 5. Lifecycle nghiệp vụ cấp cao

Một lifecycle điển hình của assignment gồm:

1. Tạo bài tập
2. Cấu hình bài tập
3. Gán bài cho lớp/học viên
4. Publish bài tập
5. Học viên nhận bài
6. Học viên thực hiện bài
7. Học viên nộp bài
8. Hệ thống ghi nhận trạng thái bài nộp
9. Giáo viên chấm bài
10. Giáo viên phản hồi
11. Trả kết quả
12. Hệ thống cập nhật điểm, tiến độ, báo cáo

## 6. Các loại bài tập chính nên bóc trong phase estimate đầu tiên

Đề xuất chia thành 4 nhóm chính:

### 6.1. Quiz / Trắc nghiệm

Đặc điểm:

- Chọn đáp án
- Có thể auto-grade toàn phần hoặc một phần
- Có thời gian làm bài hoặc không
- Có thể random câu hỏi nếu cần

### 6.2. Writing Submission

Đặc điểm:

- Học viên nhập câu trả lời dạng text hoặc upload file
- Giáo viên chấm thủ công
- Có rubric và feedback chi tiết

### 6.3. Speaking Submission

Đặc điểm:

- Học viên thu âm hoặc upload audio/video
- Giáo viên nghe và chấm thủ công
- Có thể cần feedback theo tiêu chí

### 6.4. File Assignment

Đặc điểm:

- Học viên upload file để nộp
- Giáo viên tải file/xem file/chấm và phản hồi
- Phù hợp cho bài tập không cần editor chuyên biệt

## 7. Boundary theo hệ thống

### 7.1. Student App

Phần thuộc Student App:

- Danh sách bài tập
- Chi tiết bài tập
- Màn làm quiz
- Màn nhập writing
- Màn upload file/audio/video
- Trạng thái nộp bài
- Xem kết quả và feedback

### 7.2. Teacher Portal

Phần thuộc Teacher Portal:

- Tạo bài tập
- Cấu hình assignment
- Gán bài cho lớp
- Danh sách bài nộp
- Màn chấm bài
- Màn feedback
- Quản lý trạng thái chấm

### 7.3. Core System

Phần thuộc Core System:

- Assignment model
- Submission model
- Grading model
- Rubric model
- Permission rule
- File storage
- Notification trigger
- Progress update
- Audit log

## 8. Các câu hỏi nghiệp vụ còn cần làm rõ

- Quiz có cần random đề, random câu hỏi, random đáp án không?
- Writing có cần text editor trong hệ thống hay chỉ cần upload file?
- Speaking có cần record trực tiếp trên web hay chỉ upload file?
- Có cho phép nộp lại nhiều lần không?
- Kết quả có trả ngay hay chờ giáo viên publish?
- Rubric chấm bài có dùng chung hay thay đổi theo khóa học?
- Có cần plagiarism check hoặc anti-cheating không?

## 9. Kết luận ở bước hiện tại

Đã chốt được khung scope nghiệp vụ cấp cao cho `Assignment & Assessment`.

Kết luận chính:

- Đây là module đầu tiên cần bóc sâu.
- Nên chia thành 4 loại bài tập chính để estimate.
- Nên nhìn theo lifecycle xuyên vai trò thay vì nhìn rời theo từng màn hình.
- Cần giữ rõ boundary giữa Student App, Teacher Portal và Core System.

## 10. Bước tiếp theo

Bước tiếp theo nên là:

- Bóc `Assignment & Assessment` thành các module con / epic cụ thể
- Sau đó map từng module con vào:
  - Design
  - Frontend
  - Backend
  - Testing

Tài liệu liên quan:

- [Tracking and next steps](../../00_tracking-and-next-steps.md)
- [Ma trận estimate kết hợp](../../04_hybrid-estimation-matrix.md)
