# 14. Learning Progress & Dashboard Scope

## 1. Mục tiêu tài liệu

Tài liệu này bóc tách scope nghiệp vụ của khối `Learning Progress & Dashboard`.

Đây là khối giúp LMS chuyển từ một hệ thống “có nội dung và bài tập” thành một hệ thống có khả năng:

- theo dõi tiến độ học tập,
- phản ánh chất lượng học tập,
- hỗ trợ giáo viên can thiệp,
- hỗ trợ quản lý ra quyết định dựa trên dữ liệu.

## 2. Vì sao khối này cần làm sau hai vertical đầu tiên

`Learning Progress & Dashboard` không tồn tại độc lập.

Nó phụ thuộc trực tiếp vào dữ liệu sinh ra từ:

- `Assignment & Assessment`
- `Course / Class / Lesson Structure`

Nếu chưa rõ lesson, class, enrollment, submission, result và grading status, thì không thể thiết kế progress và dashboard đúng.

## 3. Mục tiêu nghiệp vụ của khối này

Khối này cần giải được các bài toán sau:

- Học viên thấy mình đang học đến đâu
- Giáo viên thấy lớp mình đang tiến triển ra sao
- Học vụ thấy lớp nào có rủi ro chậm tiến độ
- Quản lý thấy chất lượng học tập ở mức lớp, khóa, chương trình
- Hệ thống tạo được các chỉ số nền để theo dõi và can thiệp

## 4. Các khái niệm cốt lõi cần phân biệt

### 4.1. Progress

Là tiến độ học tập của học viên hoặc lớp học theo một logic đã định.

Progress có thể dựa trên:

- lesson completion
- assignment completion
- quiz completion
- score achievement
- attendance nếu có

### 4.2. Completion

Là trạng thái hoàn thành của một đơn vị học tập.

Đơn vị đó có thể là:

- một lesson
- một assignment
- một course
- một class milestone

### 4.3. Performance

Là mức độ đạt kết quả học tập, thường gắn với:

- điểm số
- xu hướng điểm
- tỷ lệ hoàn thành
- chất lượng bài làm

### 4.4. Dashboard

Là lớp hiển thị dữ liệu đã được tổng hợp để từng vai trò ra quyết định nhanh.

Dashboard không chỉ là biểu đồ, mà là cách trình bày:

- KPI
- cảnh báo
- danh sách cần hành động
- drill-down để xem chi tiết

### 4.5. Alert / Risk signal

Là tín hiệu cho thấy một học viên hoặc lớp học có khả năng gặp vấn đề.

Ví dụ:

- chậm nộp bài
- chưa hoàn thành lesson
- điểm giảm liên tục
- nhiều bài chưa chấm

## 5. Actor chính

### 5.1. Học viên

Các hành động chính:

- Xem tiến độ học tập cá nhân
- Xem trạng thái hoàn thành lesson/assignment
- Xem kết quả học tập
- Biết mình còn gì chưa hoàn thành

### 5.2. Giáo viên

Các hành động chính:

- Xem tiến độ của lớp
- Xem học viên nào đang chậm
- Xem trạng thái nộp bài/chấm bài
- Theo dõi kết quả học tập của từng học viên

### 5.3. Học vụ / Academic Operations

Các hành động chính:

- Theo dõi tiến độ vận hành lớp
- Theo dõi lớp/học viên có rủi ro
- Theo dõi backlog giao bài/chấm bài

### 5.4. Quản lý / Manager

Các hành động chính:

- Xem dashboard tổng hợp theo chương trình, khóa, lớp
- Xem completion rate, grading turnaround, score trend
- So sánh chất lượng giữa các lớp/chương trình

### 5.5. Admin / Core System

Các hành động chính:

- Cấu hình rule tính progress nếu cần
- Cấu hình chỉ số hoặc ngưỡng cảnh báo nếu cần
- Quản lý data pipeline/reporting foundation

## 6. Lifecycle nghiệp vụ cấp cao

Một lifecycle điển hình của khối này gồm:

1. Hệ thống nhận dữ liệu từ lesson, enrollment, submission, grading
2. Hệ thống tính completion/progress/performance metric
3. Hệ thống tổng hợp dữ liệu theo cá nhân, lớp, khóa, chương trình
4. Hệ thống hiển thị dashboard theo từng vai trò
5. Người dùng drill-down vào các đối tượng cần theo dõi
6. Người dùng can thiệp dựa trên tín hiệu dữ liệu

## 7. Scope nghiệp vụ chính

Khối `Learning Progress & Dashboard` nên được hiểu là gồm 6 mảng chính.

### 7.1. Student Progress Tracking

Mục tiêu:

- Cho học viên thấy tiến độ và trạng thái hoàn thành của chính mình.

Phạm vi chính:

- Tiến độ theo course/class
- Lesson completion
- Assignment completion
- Trạng thái overdue
- Kết quả gần đây

### 7.2. Teacher Class Progress View

Mục tiêu:

- Cho giáo viên nhìn toàn cảnh lớp mình phụ trách.

Phạm vi chính:

- Tỷ lệ hoàn thành bài tập
- Trạng thái nộp bài
- Trạng thái chấm bài
- Danh sách học viên chậm tiến độ
- Kết quả học tập theo lớp

### 7.3. Academic Operations Monitoring

Mục tiêu:

- Cho học vụ theo dõi lớp học dưới góc nhìn vận hành.

Phạm vi chính:

- Lớp đang chậm tiến độ
- Lớp có nhiều bài chưa chấm
- Học viên có nguy cơ bỏ học/chậm học
- Backlog vận hành liên quan đến học tập

### 7.4. Management Dashboard

Mục tiêu:

- Cho quản lý nhìn dữ liệu tổng hợp đa lớp, đa khóa, đa chương trình.

Phạm vi chính:

- Completion rate theo class/course/program
- Score distribution / score trend
- Grading turnaround time
- Overdue assignment rate
- So sánh giữa các lớp hoặc giáo viên nếu cần

### 7.5. Progress Calculation & Metrics Engine

Mục tiêu:

- Tạo lớp logic tính toán các chỉ số progress và performance.

Phạm vi chính:

- Rule tính completion
- Rule tính progress %
- Rule tính overdue
- Rule tính metric lớp và cá nhân
- Rule tổng hợp dữ liệu cho dashboard

### 7.6. Alert & Drill-down Foundation

Mục tiêu:

- Biến dữ liệu thành tín hiệu hành động.

Phạm vi chính:

- Flag học viên chậm tiến độ
- Flag lớp có backlog chấm bài
- Drill-down từ dashboard xuống lớp hoặc học viên
- Danh sách đối tượng cần follow-up

## 8. Boundary theo hệ thống

### 8.1. Student App

Phần liên quan trực tiếp:

- Dashboard tiến độ cá nhân
- Trạng thái hoàn thành lesson/assignment
- Hiển thị overdue và kết quả học tập

### 8.2. Teacher Portal

Phần liên quan trực tiếp:

- Dashboard lớp học
- Danh sách học viên chậm tiến độ
- Trạng thái nộp bài và chấm bài
- Drill-down vào học viên/lớp

### 8.3. Manager / Academic Portal

Phần liên quan trực tiếp:

- Dashboard quản lý
- Dashboard học vụ
- KPI tổng hợp
- Alert vận hành và học tập

### 8.4. Core System

Phần liên quan trực tiếp:

- Progress model
- Metrics engine
- Aggregation logic
- Alert logic
- Reporting data layer

## 9. Các câu hỏi nghiệp vụ còn cần làm rõ

- Progress được tính theo lesson completion, assignment completion, hay score weighted?
- Completion rule có giống nhau cho mọi course hay khác nhau theo chương trình?
- Dashboard của giáo viên và học vụ có dùng cùng chỉ số hay khác nhau?
- Có cần near real-time update hay chấp nhận batch update?
- Có cần benchmark giữa các lớp/giáo viên không?
- Có cần export dashboard/report không?
- Cảnh báo chỉ để xem hay cần workflow follow-up cụ thể?

## 10. Kết luận ở bước hiện tại

Đã chốt được khung scope nghiệp vụ cấp cao cho `Learning Progress & Dashboard`.

Kết luận chính:

- Đây là vertical chuyển dữ liệu học tập thành khả năng theo dõi và quản trị.
- Vertical này phụ thuộc mạnh vào hai khối đã bóc trước đó.
- Cần làm rõ sớm rule tính progress và completion để tránh estimate sai phần backend/reporting.
- Có thể tiếp tục bóc thành module con/epic theo cùng phương pháp đã dùng ở các vertical trước.

Tài liệu liên quan:

- [Tracking and next steps](../../00_tracking-and-next-steps.md)
- [Assignment & Assessment initial estimate](../assignment-assessment/09_initial-estimate.md)
- [Course / Class / Lesson initial estimate](../course-class-lesson/13_initial-estimate.md)
