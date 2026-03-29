# 15. Learning Progress & Dashboard Modules

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Learning Progress & Dashboard` từ mức scope nghiệp vụ sang mức `module con / epic` để phục vụ estimate.

Đây là lớp trung gian giữa:

- Scope nghiệp vụ tổng quan
- Breakdown theo Design / Frontend / Backend / Testing

## 2. Nguyên tắc bóc module

Module được chia theo các tiêu chí:

- Có ý nghĩa nghiệp vụ rõ ràng
- Có thể tách được phần logic tính toán và phần hiển thị
- Có thể map sang Student App, Teacher Portal, Manager Portal, Core System
- Có thể estimate tương đối độc lập

## 3. Cấu trúc module tổng thể

Khối `Learning Progress & Dashboard` nên được chia thành 8 module con:

1. Progress Data Aggregation Foundation
2. Progress Calculation Engine
3. Student Progress Dashboard
4. Teacher Class Progress Dashboard
5. Academic Operations Monitoring Dashboard
6. Management KPI Dashboard
7. Alert & Risk Signal Engine
8. Drill-down & Reporting View

## 4. Chi tiết từng module

### Module 1. Progress Data Aggregation Foundation

Mục tiêu:

- Tổng hợp dữ liệu đầu vào từ các vertical khác để phục vụ tính progress và dashboard.

Phạm vi chính:

- Tổng hợp lesson completion data
- Tổng hợp assignment/submission/grading data
- Tổng hợp enrollment/class/course context
- Chuẩn hóa dữ liệu đầu vào cho metric calculation

Thuộc hệ thống nào:

- Core System
- Reporting layer

### Module 2. Progress Calculation Engine

Mục tiêu:

- Tính các chỉ số progress, completion và performance theo rule nghiệp vụ.

Phạm vi chính:

- Tính progress %
- Tính completion status
- Tính overdue metric
- Tính score-based metric
- Tính metric ở cấp học viên/lớp/course/program

Thuộc hệ thống nào:

- Core System
- Reporting layer

### Module 3. Student Progress Dashboard

Mục tiêu:

- Cho học viên thấy tiến độ và kết quả học tập cá nhân.

Phạm vi chính:

- Dashboard tiến độ cá nhân
- Hiển thị completion theo lesson/assignment
- Hiển thị overdue item
- Hiển thị recent result và progress summary

Thuộc hệ thống nào:

- Student App
- Core System

### Module 4. Teacher Class Progress Dashboard

Mục tiêu:

- Cho giáo viên theo dõi tiến độ và hiệu quả học tập của lớp.

Phạm vi chính:

- Completion rate theo lớp
- Trạng thái nộp bài/chấm bài
- Danh sách học viên chậm tiến độ
- Kết quả học tập theo lớp

Thuộc hệ thống nào:

- Teacher Portal
- Core System

### Module 5. Academic Operations Monitoring Dashboard

Mục tiêu:

- Cho học vụ theo dõi rủi ro vận hành liên quan đến học tập.

Phạm vi chính:

- Lớp chậm tiến độ
- Lớp có nhiều bài chưa chấm
- Học viên có tín hiệu rủi ro
- Backlog vận hành cần follow-up

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System

### Module 6. Management KPI Dashboard

Mục tiêu:

- Cho quản lý xem dữ liệu tổng hợp ở cấp vĩ mô.

Phạm vi chính:

- KPI theo class/course/program
- Completion rate
- Score trend
- Overdue rate
- Grading turnaround
- So sánh giữa các nhóm nếu cần

Thuộc hệ thống nào:

- Manager Portal
- Core System
- Reporting layer

### Module 7. Alert & Risk Signal Engine

Mục tiêu:

- Chuyển dữ liệu thành tín hiệu cảnh báo có thể hành động được.

Phạm vi chính:

- Xác định học viên chậm tiến độ
- Xác định lớp có backlog
- Xác định bài chưa chấm quá lâu
- Sinh risk flags theo rule

Thuộc hệ thống nào:

- Core System
- Reporting layer

### Module 8. Drill-down & Reporting View

Mục tiêu:

- Cho người dùng đi từ KPI tổng hợp xuống chi tiết đối tượng cần theo dõi.

Phạm vi chính:

- Drill-down từ dashboard xuống class/student/assignment
- Bảng chi tiết đối tượng rủi ro
- Filter theo thời gian, course, class, teacher
- Export dữ liệu nếu có

Thuộc hệ thống nào:

- Teacher Portal
- Manager / Academic Portal
- Core System

## 5. Mapping theo vai trò sản phẩm

### Student App

Các module liên quan trực tiếp:

- Module 3. Student Progress Dashboard

### Teacher Portal

Các module liên quan trực tiếp:

- Module 4. Teacher Class Progress Dashboard
- Module 8. Drill-down & Reporting View

### Manager / Academic Portal

Các module liên quan trực tiếp:

- Module 5. Academic Operations Monitoring Dashboard
- Module 6. Management KPI Dashboard
- Module 8. Drill-down & Reporting View

### Core System / Shared Services

Các module liên quan trực tiếp:

- Module 1 đến Module 8

## 6. Phụ thuộc quan trọng giữa các module

- Module 1 là nền cho Module 2.
- Module 2 là nền cho Module 3, 4, 5, 6 và 7.
- Module 7 là một lớp logic bổ sung chạy trên dữ liệu từ Module 1 và 2.
- Module 8 phụ thuộc dữ liệu và KPI từ Module 3 đến 7.

## 7. Độ phức tạp tương đối sơ bộ

| Module | Độ phức tạp sơ bộ | Ghi chú |
|---|---|---|
| Progress Data Aggregation Foundation | M/L | Nhiều dependency dữ liệu từ vertical khác |
| Progress Calculation Engine | L | Logic tính toán và quy tắc nghiệp vụ là trọng tâm |
| Student Progress Dashboard | M | UI vừa phải, phụ thuộc dữ liệu đúng |
| Teacher Class Progress Dashboard | M | Nhiều danh sách hành động và trạng thái lớp |
| Academic Operations Monitoring Dashboard | M/L | Nhiều góc nhìn vận hành và cảnh báo |
| Management KPI Dashboard | M/L | Tổng hợp đa cấp và có thể cần so sánh |
| Alert & Risk Signal Engine | M/L | Phụ thuộc rule cảnh báo và tần suất cập nhật |
| Drill-down & Reporting View | M/L | Filter, detail view, export và dependency dữ liệu |

## 8. Kết luận ở bước hiện tại

Đã bóc `Learning Progress & Dashboard` thành 8 module con đủ rõ để sang bước breakdown theo discipline.

Kết luận chính:
 
- Cần tách rõ `data aggregation`, `calculation engine`, `dashboard UI`, `alert engine`.
- `Progress Calculation Engine` là module trung tâm của vertical này.
- `Drill-down & Reporting View` là phần dễ bị underestimate nếu chỉ nhìn dashboard ở mức giao diện.

Tài liệu liên quan:

- [Learning Progress & Dashboard scope](./14_scope.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
