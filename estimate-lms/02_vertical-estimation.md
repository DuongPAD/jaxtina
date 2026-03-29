# 02. Bóc Tách Theo Chiều Dọc

## 1. Khi nào dùng cách chia theo chiều dọc

Cách chia này phù hợp khi:

- Trình bày phạm vi với client
- Báo giá theo nhóm tính năng/sản phẩm
- Chốt MVP, phase 1, phase 2
- Giải thích “tiền đang đi vào đâu”

## 2. Cấu trúc đề xuất

Thay vì chỉ viết:

- Web-App cho học viên
- Portal cho giáo viên và quản lý

nên chia thành các khối sản phẩm có ý nghĩa nghiệp vụ hơn.

## 3. Cấu trúc chiều dọc khuyến nghị cho LMS

### 3.1. Vertical A. Student Learning App

Các epic lớn:

- A1. Authentication & Student Profile
- A2. Student Dashboard
- A3. My Courses / My Classes
- A4. Lesson Viewer & Learning Content
- A5. Assignment Submission
- A6. Quiz/Test Taking
- A7. Results, Feedback & Progress
- A8. Notification Center

### 3.2. Vertical B. Teacher Operations Portal

Các epic lớn:

- B1. Teacher Dashboard
- B2. Class Management
- B3. Assignment Creation
- B4. Submission Review
- B5. Grading & Feedback
- B6. Learning Material Management
- B7. Student Progress Tracking

### 3.3. Vertical C. Manager / Academic Operations Portal

Các epic lớn:

- C1. Operations Dashboard
- C2. Course & Class Monitoring
- C3. Teacher Performance View
- C4. Student Progress Overview
- C5. Reporting & Export
- C6. Notification / Announcement Management

### 3.4. Vertical D. Admin & Core System

Các epic lớn:

- D1. User & Role Management
- D2. Course / Program / Class Configuration
- D3. Content Management
- D4. Question Bank / Assignment Templates
- D5. Grading Rubric Configuration
- D6. System Settings
- D7. Audit Log

### 3.5. Vertical E. Integration & Platform

Các epic lớn:

- E1. Identity / SSO
- E2. Communication Integration
- E3. CRM / ERP / Scheduling Integration
- E4. Media / Storage / CDN
- E5. Analytics / Data Export

## 4. Điểm mạnh của cách chia này

- Dễ nói chuyện với client.
- Dễ chia phase theo business value.
- Dễ gắn với pricing theo package hoặc module.

## 5. Điểm yếu của cách chia này

- Không phản ánh rõ team nào làm gì.
- Dễ bị underestimate các phần dùng chung.
- Dễ bỏ sót effort design system, API dùng chung, QA regression, DevOps.

## 6. Kết luận

Chiều dọc là lớp trình bày bên ngoài.

Muốn estimate và delivery đúng, cần bóc tiếp từng vertical theo:

- Design
- Frontend
- Backend
- Testing

Xem tiếp:

- [03. Bóc tách theo chiều ngang](./03_horizontal-delivery-breakdown.md)
- [04. Ma trận estimate kết hợp](./04_hybrid-estimation-matrix.md)
