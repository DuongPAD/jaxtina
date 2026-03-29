# 01. Tổng Quan Scope LMS

## 1. Mục tiêu tài liệu

Tài liệu này xác định các khối lớn thường có trong một dự án LMS để làm nền cho việc estimate.

Ở bước này chưa đi vào effort chi tiết, mà tập trung trả lời câu hỏi: `Một LMS cần có những gì?`

## 2. Cách nhìn tổng thể

Một LMS cho trung tâm Anh ngữ thường không chỉ là “web học online”, mà là một hệ thống gồm:

- Kênh cho học viên học tập và làm bài.
- Kênh cho giáo viên vận hành lớp học, giao bài, chấm bài.
- Kênh cho quản lý/học vụ theo dõi tiến độ và chất lượng đào tạo.
- Hệ thống backend dùng chung cho nội dung, phân quyền, dữ liệu, báo cáo, tích hợp.

## 3. Các khối lớn của LMS

### 3.1. Student Web-App

Đây là kênh tương tác chính của học viên.

Các nhóm chức năng lớn:

- Đăng nhập/đăng xuất/quên mật khẩu
- Trang tổng quan học tập
- Danh sách khóa học/lớp học
- Xem bài học và học liệu
- Làm bài tập
- Nộp bài
- Xem kết quả, nhận feedback
- Theo dõi tiến độ học tập
- Nhận thông báo
- Hồ sơ cá nhân

### 3.2. Teacher & Manager Portal

Đây là portal để giáo viên, học vụ và quản lý vận hành hệ thống.

Các nhóm chức năng lớn:

- Quản lý lớp học
- Quản lý học viên trong lớp
- Giao bài tập
- Chấm bài và feedback
- Quản lý học liệu
- Theo dõi tiến độ lớp học
- Dashboard và báo cáo
- Quản lý lịch học/đợt học nếu có
- Quản lý thông báo

### 3.3. Admin & Core Platform

Đây là phần backend/core dùng chung, thường không thấy hết ở phía UI nhưng chiếm effort lớn.

Các nhóm chức năng lớn:

- Quản lý người dùng và phân quyền
- Quản lý khóa học/chương trình/lớp
- CMS học liệu
- Ngân hàng câu hỏi/bài tập
- Cấu hình rubric chấm bài
- Cấu hình notification
- Audit log
- Cấu hình hệ thống

### 3.4. Shared Services & Integrations

Các phần dùng chung hoặc tích hợp ngoài hệ thống:

- Notification service
- File storage/media handling
- Search/filter service
- Tích hợp email/SMS/Zalo
- Tích hợp SSO nếu có
- Tích hợp CRM/ERP/học phí/lịch học nếu có
- Reporting/export data

### 3.5. Engineering & Delivery Work

Những phần này thường bị quên khi estimate nếu chỉ nhìn tính năng:

- BA/PO clarification
- UX/UI design system
- Kiến trúc hệ thống
- DevOps/CI-CD
- QA planning và test execution
- UAT support
- Bug fixing, stabilization
- Project management
- Release management

## 4. Những nhóm chức năng nghiệp vụ cốt lõi nên xét trong LMS

Để estimate đúng, nên nhóm theo capability lớn trước:

1. Authentication & Authorization
2. Course & Class Management
3. Learning Content Delivery
4. Assignment & Assessment
5. Grading & Feedback
6. Learning Progress Tracking
7. Reporting & Dashboard
8. Notification & Communication
9. User & Role Administration
10. Integration & Platform Foundation

## 5. Cách dùng cho bước tiếp theo

Sau khi chốt scope overview này, cần bóc tiếp theo 2 hướng:

- Theo chiều dọc: nhìn theo từng khối sản phẩm để báo giá.
- Theo chiều ngang: nhìn theo từng discipline để tổ chức delivery.

Xem tiếp:

- [02. Bóc tách theo chiều dọc](./02_vertical-estimation.md)
- [03. Bóc tách theo chiều ngang](./03_horizontal-delivery-breakdown.md)
