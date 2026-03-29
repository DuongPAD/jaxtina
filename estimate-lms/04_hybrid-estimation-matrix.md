# 04. Ma Trận Estimate Kết Hợp

## 1. Kết luận quan trọng

Để estimate LMS dễ hiểu nhất, nên dùng mô hình 3 tầng:

- Tầng 1: Vertical theo module/nhóm sản phẩm
- Tầng 2: Horizontal theo discipline
- Tầng 3: Task nhỏ để estimate effort

Nói ngắn gọn:

`Estimate cho client = nhìn theo vertical`

`Estimate để triển khai = nhìn theo hybrid matrix`

## 2. Cấu trúc hybrid được khuyến nghị

Ví dụ với `Student Learning App`:

- Student Learning App
  - Design
  - Frontend
  - Backend
  - Testing

Ví dụ với `Teacher Operations Portal`:

- Teacher Operations Portal
  - Design
  - Frontend
  - Backend
  - Testing

Ví dụ với `Manager Portal`:

- Manager Portal
  - Design
  - Frontend
  - Backend
  - Testing

Ví dụ với `Admin & Core System`:

- Admin & Core System
  - Design
  - Frontend
  - Backend
  - Testing

## 3. Ma trận mẫu ở level 1

| Vertical / Module | Design | Frontend | Backend | Testing |
|---|---:|---:|---:|---:|
| Student Learning App | TBD | TBD | TBD | TBD |
| Teacher Operations Portal | TBD | TBD | TBD | TBD |
| Manager / Academic Portal | TBD | TBD | TBD | TBD |
| Admin & Core System | TBD | TBD | TBD | TBD |
| Shared Integration & Platform | TBD | TBD | TBD | TBD |

## 4. Ma trận mẫu ở level 2

### 4.1. Student Learning App

| Module nhỏ | Design | Frontend | Backend | Testing |
|---|---:|---:|---:|---:|
| Authentication & Profile | TBD | TBD | TBD | TBD |
| Dashboard | TBD | TBD | TBD | TBD |
| My Courses / My Classes | TBD | TBD | TBD | TBD |
| Lesson Viewer | TBD | TBD | TBD | TBD |
| Assignment Submission | TBD | TBD | TBD | TBD |
| Quiz / Test Taking | TBD | TBD | TBD | TBD |
| Result / Feedback / Progress | TBD | TBD | TBD | TBD |
| Notification Center | TBD | TBD | TBD | TBD |

### 4.2. Teacher Operations Portal

| Module nhỏ | Design | Frontend | Backend | Testing |
|---|---:|---:|---:|---:|
| Teacher Dashboard | TBD | TBD | TBD | TBD |
| Class Management | TBD | TBD | TBD | TBD |
| Assignment Creation | TBD | TBD | TBD | TBD |
| Submission Review | TBD | TBD | TBD | TBD |
| Grading & Feedback | TBD | TBD | TBD | TBD |
| Learning Material Management | TBD | TBD | TBD | TBD |
| Student Progress Tracking | TBD | TBD | TBD | TBD |

### 4.3. Manager / Academic Portal

| Module nhỏ | Design | Frontend | Backend | Testing |
|---|---:|---:|---:|---:|
| Operations Dashboard | TBD | TBD | TBD | TBD |
| Course / Class Monitoring | TBD | TBD | TBD | TBD |
| Student Progress Overview | TBD | TBD | TBD | TBD |
| Teacher Performance View | TBD | TBD | TBD | TBD |
| Reporting / Export | TBD | TBD | TBD | TBD |
| Announcement Management | TBD | TBD | TBD | TBD |

### 4.4. Admin & Core System

| Module nhỏ | Design | Frontend | Backend | Testing |
|---|---:|---:|---:|---:|
| User & Role Management | TBD | TBD | TBD | TBD |
| Program / Course / Class Setup | TBD | TBD | TBD | TBD |
| Content Management | TBD | TBD | TBD | TBD |
| Question Bank / Template | TBD | TBD | TBD | TBD |
| Rubric Configuration | TBD | TBD | TBD | TBD |
| System Settings / Audit Log | TBD | TBD | TBD | TBD |

### 4.5. Shared Integration & Platform

| Module nhỏ | Design | Frontend | Backend | Testing |
|---|---:|---:|---:|---:|
| Notification Service | TBD | TBD | TBD | TBD |
| File / Media Storage | TBD | TBD | TBD | TBD |
| Identity / SSO | TBD | TBD | TBD | TBD |
| CRM / ERP Integration | TBD | TBD | TBD | TBD |
| Reporting Data Layer | TBD | TBD | TBD | TBD |

## 5. Cách estimate man-month theo hybrid matrix

Trong từng ô của ma trận:

- Bóc ra task nhỏ
- Estimate effort theo man-day
- Cộng lại theo discipline
- Quy đổi lên man-month

Ví dụ:

- `Student App > Assignment Submission > Frontend`
  - Màn danh sách bài tập
  - Màn chi tiết bài tập
  - Form nộp bài
  - Upload file
  - Validation
  - API integration
  - Error/loading states

Sau đó mới quy đổi tổng effort của ô này.

## 6. Cách dùng thực tế

### Dùng với client

- Trình bày theo vertical/module.
- Chỉ show effort tổng theo từng vertical hoặc phase.

### Dùng nội bộ

- Breakdown theo matrix.
- Giao việc theo từng discipline trong từng module.
- Dùng để tracking actual effort và burn rate.

## 7. Kết luận

Đây là cách biểu thị dễ hiểu nhất vì:

- Client hiểu được mình đang mua những khối giá trị nào.
- Team hiểu được mình phải làm gì theo từng vai trò.
- PM/PO dễ kiểm soát estimate, dependency và rủi ro.
