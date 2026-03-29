# 16. Learning Progress & Dashboard Hybrid Breakdown

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Learning Progress & Dashboard` theo mô hình hybrid:

- Theo chiều dọc: module nghiệp vụ
- Theo chiều ngang: Design / Frontend / Backend / Testing

Mục tiêu của bước này:

- Tạo khung breakdown đủ chi tiết để chuẩn bị estimate effort
- Tách rõ effort của phần dashboard UI và phần metrics/reporting engine
- Tránh bỏ sót dependency dữ liệu từ các vertical khác

## 2. Cách đọc tài liệu

Mỗi module sẽ được bóc theo 4 nhóm:

- Design
- Frontend
- Backend
- Testing

Ở bước này, các đầu việc mới dừng ở `task group`, chưa đi đến mức estimate từng dòng nhỏ nhất.

## 3. Breakdown theo module

### Module 1. Progress Data Aggregation Foundation

#### Design

- Thiết kế mô hình dữ liệu đầu vào cho progress
- Thiết kế mapping giữa lesson, assignment, enrollment, result
- Thiết kế logic grouping dữ liệu cho dashboard

#### Frontend

- Frontend gần như không đáng kể, chỉ cần hỗ trợ debug/admin view nếu có

#### Backend

- Xây tầng tổng hợp dữ liệu từ lesson/submission/grading/enrollment
- Chuẩn hóa data contract cho progress engine
- Xử lý association giữa các nguồn dữ liệu
- Xử lý refresh/update dữ liệu nền

#### Testing

- Test data aggregation accuracy
- Test consistency giữa các nguồn dữ liệu
- Test edge case thiếu dữ liệu hoặc dữ liệu không đồng nhất

### Module 2. Progress Calculation Engine

#### Design

- Thiết kế logic KPI/progress rule
- Thiết kế cách diễn giải progress/completion/performance
- Thiết kế rule cho overdue và progress state

#### Frontend

- Frontend gần như không đáng kể, chủ yếu tiêu thụ kết quả tính toán

#### Backend

- Xây rule engine tính progress %
- Xây rule completion status
- Xây overdue calculation
- Xây score/performance aggregation
- Xây logic tính metric theo student/class/course/program

#### Testing

- Test công thức tính metric
- Test case theo từng trạng thái học tập
- Test edge case dữ liệu thiếu hoặc xung đột
- Test consistency giữa các level tổng hợp

### Module 3. Student Progress Dashboard

#### Design

- Thiết kế dashboard tiến độ cá nhân
- Thiết kế hiển thị progress summary
- Thiết kế overdue/recent result block
- Thiết kế lesson/assignment completion view

#### Frontend

- Xây dashboard học viên
- Xây progress card/summary
- Xây danh sách overdue hoặc pending item
- Xây phần recent results
- Tích hợp filter hoặc tab nếu có

#### Backend

- Xây API lấy progress summary của học viên
- Xây API lấy overdue/pending item
- Xây API lấy recent result/progress detail
- Tối ưu dữ liệu hiển thị theo học viên

#### Testing

- Test hiển thị dashboard học viên
- Test progress summary accuracy
- Test overdue/pending item
- Test dữ liệu recent result

### Module 4. Teacher Class Progress Dashboard

#### Design

- Thiết kế dashboard lớp cho giáo viên
- Thiết kế bảng học viên chậm tiến độ
- Thiết kế block completion/submission/grading summary

#### Frontend

- Xây dashboard giáo viên theo lớp
- Xây bảng học viên cần theo dõi
- Xây chart/table completion và grading status
- Xây filter theo lớp hoặc thời gian nếu có

#### Backend

- Xây API dashboard lớp
- Xây API danh sách học viên chậm tiến độ
- Xây API summary về submission/grading/completion
- Tối ưu dữ liệu theo class context

#### Testing

- Test dashboard lớp
- Test dữ liệu học viên chậm tiến độ
- Test completion/submission/grading summary
- Test filter theo lớp

### Module 5. Academic Operations Monitoring Dashboard

#### Design

- Thiết kế dashboard học vụ
- Thiết kế danh sách lớp có rủi ro vận hành
- Thiết kế các chỉ số backlog cần follow-up

#### Frontend

- Xây dashboard học vụ
- Xây bảng lớp chậm tiến độ
- Xây bảng bài chưa chấm/quá hạn
- Xây filter theo chương trình/lớp/thời gian

#### Backend

- Xây API vận hành học vụ
- Tính chỉ số backlog, overdue, ungraded
- Xây logic gom nhóm lớp/học viên có rủi ro
- Tối ưu dữ liệu theo view học vụ

#### Testing

- Test dashboard học vụ
- Test data backlog/risk accuracy
- Test filter và grouping
- Test consistency giữa dashboard học vụ và dữ liệu gốc

### Module 6. Management KPI Dashboard

#### Design

- Thiết kế dashboard KPI cấp quản lý
- Thiết kế KPI summary block
- Thiết kế chart/trend/comparison view

#### Frontend

- Xây dashboard KPI quản lý
- Xây chart/trend/table KPI
- Xây filter theo program/course/class/time range
- Xây comparison view nếu có

#### Backend

- Xây API KPI tổng hợp
- Tính completion rate, overdue rate, grading turnaround, score trend
- Xây aggregation theo class/course/program
- Tối ưu query dashboard cấp quản lý

#### Testing

- Test KPI summary accuracy
- Test trend/comparison logic
- Test filter và aggregate level
- Test performance cơ bản của dashboard

### Module 7. Alert & Risk Signal Engine

#### Design

- Thiết kế bộ tín hiệu cảnh báo
- Thiết kế ngưỡng cảnh báo và trạng thái risk
- Thiết kế cách hiển thị alert ở các dashboard

#### Frontend

- Xây UI risk badge/alert state
- Xây danh sách đối tượng có tín hiệu cảnh báo
- Tích hợp alert vào dashboard liên quan

#### Backend

- Xây rule xác định risk signal
- Xây logic flag học viên/lớp/bài chưa chấm
- Xây API hoặc data feed cho alert
- Xử lý cập nhật trạng thái risk

#### Testing

- Test risk rule accuracy
- Test alert visibility theo đúng vai trò
- Test consistency giữa alert và dữ liệu nền
- Test edge case khi trạng thái dữ liệu thay đổi

### Module 8. Drill-down & Reporting View

#### Design

- Thiết kế luồng đi từ KPI xuống chi tiết
- Thiết kế bảng chi tiết và filter
- Thiết kế export/report view nếu có

#### Frontend

- Xây màn drill-down
- Xây bảng dữ liệu chi tiết
- Xây filter nâng cao
- Xây export action nếu có

#### Backend

- Xây API chi tiết theo drill-down path
- Xây query chi tiết theo class/student/assignment
- Xây filter/search/export logic
- Tối ưu hiệu năng cho view chi tiết

#### Testing

- Test flow drill-down end-to-end
- Test filter/search/export
- Test consistency giữa dashboard tổng hợp và dữ liệu chi tiết
- Test performance cơ bản cho view chi tiết

## 4. Nhìn theo discipline tổng hợp

### Design

Design effort tập trung mạnh vào:

- Cấu trúc KPI theo từng vai trò
- Logic hiển thị progress/completion/performance
- Alert state
- Drill-down path

Điểm cần lưu ý:

- Design ở vertical này không chỉ là UI, mà còn là định nghĩa metric và cách diễn giải dữ liệu.

### Frontend

Frontend effort tập trung mạnh vào:

- Dashboard widget/card/table/chart
- Filter và drill-down
- Hiển thị risk state
- Đồng bộ trải nghiệm giữa teacher dashboard, manager dashboard và student dashboard

Điểm cần lưu ý:

- Số màn không quá nhiều, nhưng mỗi màn có mật độ dữ liệu cao.

### Backend

Backend effort tập trung mạnh vào:

- Data aggregation
- Calculation engine
- Alert engine
- Reporting query
- Aggregation theo nhiều cấp dữ liệu

Điểm cần lưu ý:

- Đây là vertical có effort backend/reporting rất lớn.
- Nếu estimate chỉ dựa trên dashboard UI thì sẽ sai đáng kể.

### Testing

Testing effort tập trung mạnh vào:

- Accuracy của metric
- Consistency giữa dashboard tổng hợp và drill-down
- Filter/search/export
- Alert correctness

Điểm cần lưu ý:

- Testing ở vertical này phụ thuộc nặng vào test data và rule validation.

## 5. Những dependency lớn cần ghi nhớ

- Data Aggregation phụ thuộc trực tiếp vào assignment, grading, lesson, enrollment.
- Progress Calculation phụ thuộc Data Aggregation.
- Các dashboard phụ thuộc Progress Calculation.
- Alert Engine chạy trên dữ liệu từ Aggregation và Calculation.
- Drill-down phụ thuộc toàn bộ các lớp trên.

## 6. Kết luận ở bước hiện tại

`Learning Progress & Dashboard` hiện đã được bóc đến mức đủ để gán effort sơ bộ.

Kết luận chính:

- Cấu trúc hybrid đã đủ rõ cho BA/PM estimate.
- `Progress Calculation Engine`, `Alert & Risk Signal Engine` và `Drill-down & Reporting View` là các khu vực có khả năng bị underestimate cao nhất.
- Effort backend và testing của vertical này sẽ nặng hơn cảm nhận ban đầu nếu chỉ nhìn ở góc độ dashboard.

Tài liệu liên quan:

- [Learning Progress & Dashboard modules](./15_modules.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
