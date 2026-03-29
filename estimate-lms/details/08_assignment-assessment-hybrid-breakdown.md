# 08. Assignment & Assessment Hybrid Breakdown

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Assignment & Assessment` theo mô hình hybrid:

- Theo chiều dọc: module nghiệp vụ
- Theo chiều ngang: Design / Frontend / Backend / Testing

Mục tiêu của bước này:

- Tạo khung breakdown đủ chi tiết để chuẩn bị estimate effort
- Làm rõ dependency giữa các discipline
- Tránh bỏ sót effort ẩn khi gán man-day/man-month

## 2. Cách đọc tài liệu

Mỗi module sẽ được bóc theo 4 nhóm:

- Design
- Frontend
- Backend
- Testing

Ở bước này, các đầu việc mới dừng ở `task group`, chưa đi đến mức estimate từng dòng nhỏ nhất.

## 3. Breakdown theo module

### Module 1. Assignment Definition & Configuration

#### Design

- Thiết kế flow tạo assignment
- Thiết kế form cấu hình assignment theo loại bài tập
- Thiết kế trạng thái draft / published
- Thiết kế UX cho deadline, rule nộp bài, rubric attachment

#### Frontend

- Xây màn danh sách assignment
- Xây màn tạo assignment
- Xây màn sửa assignment
- Xây form dynamic theo loại assignment
- Tích hợp upload tài liệu đính kèm
- Tích hợp validation và trạng thái draft / published

#### Backend

- Thiết kế data model cho assignment
- Xây API create / update / get assignment
- Xây business rule cho loại assignment
- Xử lý metadata của deadline, score, submission rule
- Xử lý association với rubric/tài liệu/class

#### Testing

- Viết test case cho flow tạo/sửa assignment
- Test validation theo từng loại assignment
- Test trạng thái draft / published
- Test permission cho giáo viên và người vận hành

### Module 2. Assignment Distribution

#### Design

- Thiết kế flow publish assignment
- Thiết kế UX chọn lớp / nhóm học viên
- Thiết kế trạng thái mở / đóng / unpublished

#### Frontend

- Xây UI gán bài cho lớp hoặc nhóm học viên
- Xây UI publish / unpublish
- Hiển thị trạng thái phân phối assignment
- Tích hợp trigger notification

#### Backend

- Thiết kế model phân phối assignment
- Xây API assign assignment vào class/student group
- Xử lý rule publish window
- Tạo trigger notification khi publish
- Xử lý trạng thái visible cho học viên

#### Testing

- Test flow publish/unpublish
- Test assignment đúng lớp/đúng học viên
- Test trạng thái mở/đóng theo thời gian
- Test trigger notification

### Module 3. Student Assignment Inbox & Detail

#### Design

- Thiết kế danh sách bài tập cho học viên
- Thiết kế filter và trạng thái bài tập
- Thiết kế màn chi tiết assignment
- Thiết kế cách hiển thị deadline, attachment, status

#### Frontend

- Xây trang danh sách bài tập
- Xây filter theo trạng thái
- Xây trang chi tiết bài tập
- Hiển thị attachment, hướng dẫn, hạn nộp
- Hiển thị trạng thái chưa nộp / đã nộp / quá hạn

#### Backend

- Xây API lấy assignment list theo học viên
- Xây API chi tiết assignment
- Xử lý trạng thái assignment theo user context
- Xử lý permission và visibility

#### Testing

- Test danh sách bài tập theo đúng user
- Test filter theo trạng thái
- Test màn chi tiết bài tập
- Test case deadline và quá hạn

### Module 4. Submission Handling

#### Design

- Thiết kế flow nộp bài
- Thiết kế UX cho text submission, file upload, audio/video upload
- Thiết kế trạng thái draft / submitted / resubmitted
- Thiết kế thông báo thành công/thất bại

#### Frontend

- Xây form nhập bài viết
- Xây upload file/audio/video
- Xây validation dung lượng/định dạng
- Xây action submit / resubmit
- Hiển thị submission status
- Hiển thị timestamp và lịch sử nộp nếu có

#### Backend

- Thiết kế data model cho submission
- Xây API create/update/submit submission
- Xử lý upload và lưu trữ file
- Xử lý trạng thái draft / submitted / resubmitted
- Xử lý validation phía server
- Ghi nhận timestamp, attempt, submission history

#### Testing

- Test các loại nộp bài khác nhau
- Test upload file/audio/video
- Test rule resubmission
- Test trạng thái submission
- Test lỗi upload, lỗi định dạng, lỗi quá hạn

### Module 5. Quiz Engine

#### Design

- Thiết kế experience làm quiz
- Thiết kế cách hiển thị câu hỏi và điều hướng
- Thiết kế timer nếu có
- Thiết kế màn kết quả quiz

#### Frontend

- Xây màn làm quiz
- Xây component câu hỏi và đáp án
- Xây điều hướng giữa các câu
- Xây timer nếu có
- Xây submit quiz và xác nhận nộp
- Xây màn hiển thị kết quả

#### Backend

- Thiết kế question/answer/attempt model
- Xây API lấy đề quiz
- Xây API submit quiz
- Xử lý auto-grade
- Tính điểm và lưu attempt
- Xử lý giới hạn thời gian/lần làm nếu có

#### Testing

- Test flow làm quiz end-to-end
- Test auto-grade
- Test timer và timeout
- Test attempt history nếu có
- Test các edge case mất kết nối / submit trùng

### Module 6. Manual Grading & Feedback

#### Design

- Thiết kế màn danh sách bài nộp
- Thiết kế màn chấm bài
- Thiết kế UX nhập điểm, rubric, feedback
- Thiết kế trạng thái draft grading / published result

#### Frontend

- Xây trang danh sách submission
- Xây trang xem submission detail
- Xây form chấm điểm
- Xây UI chấm theo rubric
- Xây UI feedback text / file / audio nếu có
- Xây publish result action

#### Backend

- Thiết kế grading model
- Xây API danh sách bài nộp
- Xây API grading / save draft / publish result
- Xử lý rule rubric scoring
- Xử lý feedback persistence
- Xử lý permission và audit log cho grading

#### Testing

- Test danh sách bài nộp
- Test flow chấm bài thủ công
- Test rubric scoring
- Test feedback publish
- Test permission và audit behavior

### Module 7. Result Publication & Progress Update

#### Design

- Thiết kế cách hiển thị điểm và feedback cho học viên
- Thiết kế trạng thái completion / graded / pending
- Thiết kế logic hiển thị kết quả sau publish

#### Frontend

- Xây màn xem kết quả
- Xây UI xem feedback
- Hiển thị completion status
- Hiển thị progress update liên quan đến assignment

#### Backend

- Xây API lấy result/feedback
- Xử lý publish result visibility
- Cập nhật progress metric
- Cập nhật completion status
- Ghi dữ liệu cho reporting/dashboard

#### Testing

- Test hiển thị kết quả sau publish
- Test trạng thái completion và grading
- Test đồng bộ dữ liệu sang progress/reporting

### Module 8. Assignment Monitoring & Operations

#### Design

- Thiết kế dashboard vận hành assignment
- Thiết kế bảng theo dõi overdue, ungraded, completion rate
- Thiết kế filter theo lớp, khóa, giáo viên, thời gian

#### Frontend

- Xây dashboard assignment operations
- Xây bảng và filter
- Xây export action nếu có
- Xây drill-down vào lớp/bài tập cụ thể

#### Backend

- Xây reporting query cho assignment
- Tính metric overdue / ungraded / completion rate / turnaround time
- Xây API dashboard và export
- Tối ưu hiệu năng truy vấn báo cáo

#### Testing

- Test dashboard data accuracy
- Test filter và export
- Test metric calculation
- Test hiệu năng cơ bản cho các truy vấn báo cáo

## 4. Nhìn theo discipline tổng hợp

### Design

Design effort tập trung mạnh vào:

- Flow tạo assignment
- Flow nộp bài
- Flow làm quiz
- Flow chấm bài
- Flow xem kết quả
- Dashboard vận hành

Điểm cần lưu ý:

- Nếu có nhiều loại assignment khác nhau, design complexity tăng rõ.
- Submission và grading là 2 khu vực có UX complexity cao nhất.

### Frontend

Frontend effort tập trung mạnh vào:

- Form động theo loại assignment
- Upload file/audio/video
- Quiz player
- Grading UI
- Dashboard/filter/reporting UI

Điểm cần lưu ý:

- Student App và Teacher Portal có dependency chặt với cùng một core data model.
- Frontend complexity tăng mạnh nếu cần rich text editor, audio recorder hoặc rubric UI phức tạp.

### Backend

Backend effort tập trung mạnh vào:

- Assignment/submission/grading model
- Attempt handling cho quiz
- File/media handling
- Permission rule
- Reporting metric
- Notification trigger

Điểm cần lưu ý:

- Đây là discipline chi phối phần lớn business logic.
- Các quyết định về resubmission, visibility, publish result, rubric scoring ảnh hưởng trực tiếp đến estimate backend.

### Testing

Testing effort tập trung mạnh vào:

- End-to-end flow từ giao bài đến chấm bài
- Multi-role validation
- File handling
- Quiz auto-grade
- Manual grading
- Reporting accuracy

Điểm cần lưu ý:

- Đây là khu vực có nhiều cross-role regression nhất trong LMS.

## 5. Những dependency lớn cần ghi nhớ

- Assignment Definition là tiền đề cho Distribution.
- Distribution là tiền đề cho Student Inbox.
- Submission Handling và Quiz Engine là hai nhánh chính của learner flow.
- Manual Grading phụ thuộc submission/quiz result.
- Result Publication phụ thuộc grading.
- Monitoring & Operations phụ thuộc toàn bộ dữ liệu trước đó.

## 6. Kết luận ở bước hiện tại

`Assignment & Assessment` hiện đã được bóc đến mức đủ để gán effort sơ bộ.

Kết luận chính:

- Cấu trúc hybrid đã đủ rõ cho BA/PM estimate.
- Có thể nhìn effort theo module hoặc theo discipline.
- Có thể bắt đầu gán man-day/man-month cho từng module trong bước tiếp theo.

## 7. Bước tiếp theo

Bước tiếp theo nên là:

- Gán effort sơ bộ cho từng module theo:
  - Design
  - Frontend
  - Backend
  - Testing

Tài liệu liên quan:

- [Assignment & Assessment modules](./07_assignment-assessment-modules.md)
- [Tracking and next steps](../00_tracking-and-next-steps.md)
