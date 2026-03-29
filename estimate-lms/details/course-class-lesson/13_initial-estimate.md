# 13. Course / Class / Lesson Structure Initial Estimate

## 1. Mục tiêu tài liệu

Tài liệu này đưa ra estimate sơ bộ cho `Course / Class / Lesson Structure` theo mô hình:

- Module nghiệp vụ
- Design / Frontend / Backend / Testing

Mục tiêu của estimate này:

- Dùng cho planning ban đầu
- Dùng cho BA/PM nhìn phân bổ effort của vertical nền tảng
- Dùng làm cơ sở cộng dồn estimate tổng cho LMS

## 2. Nguyên tắc estimate trong tài liệu này

- Đơn vị estimate gốc: `man-day`
- Quy đổi tham chiếu: `1 man-month = 20 man-day`
- Estimate này là `sơ bộ`, chưa gồm contingency
- Estimate này giả định:
  - Hệ thống dùng chung core backend cho student app, teacher portal và manager portal
  - Chưa tính multi-tenant/white-label nâng cao
  - Chưa tính data migration phức tạp từ hệ thống cũ
  - Chưa tính scheduling engine nâng cao hoặc timetable optimization
  - Chưa tính versioning phức tạp cho syllabus/course

## 3. Bảng estimate sơ bộ theo module x discipline

| Module | Design | Frontend | Backend | Testing | Total MD |
|---|---:|---:|---:|---:|---:|
| 1. Program & Course Catalog Management | 4 | 6 | 7 | 4 | 21 |
| 2. Course Syllabus & Lesson Structure | 5 | 8 | 9 | 5 | 27 |
| 3. Learning Material Mapping | 4 | 6 | 7 | 4 | 21 |
| 4. Class Lifecycle Management | 4 | 7 | 8 | 4 | 23 |
| 5. Enrollment Management | 5 | 8 | 10 | 5 | 28 |
| 6. Teacher Assignment Management | 3 | 5 | 6 | 3 | 17 |
| 7. Lesson Visibility & Access Control | 5 | 8 | 11 | 5 | 29 |
| 8. Class Structure Monitoring Foundation | 3 | 5 | 7 | 3 | 18 |
| **Tổng** | **33** | **53** | **65** | **33** | **184** |

## 4. Quy đổi sơ bộ theo man-month

| Discipline | Man-day | Man-month |
|---|---:|---:|
| Design | 33 | 1.65 |
| Frontend | 53 | 2.65 |
| Backend | 65 | 3.25 |
| Testing | 33 | 1.65 |
| **Tổng** | **184** | **9.20** |

## 5. Cách đọc con số này

`9.20 man-month` là effort cộng gộp của vertical này, không phải timeline thực hiện.

Đây là vertical nền tảng dữ liệu và vận hành, nên:

- effort backend chiếm tỷ trọng cao
- nhiều hạng mục nhìn giống CRUD nhưng ảnh hưởng sâu đến permission, visibility và reporting
- nếu dữ liệu nền ở vertical này sai, các vertical phía sau sẽ bị kéo lệch estimate hoặc phát sinh rework

## 6. Nhận xét theo từng module

### 6.1. Program & Course Catalog Management

Tổng: `21 MD`

Nhận xét:

- Mức độ trung bình
- Chủ yếu là CRUD có cấu trúc rõ, nhưng cần taxonomy ổn định

### 6.2. Course Syllabus & Lesson Structure

Tổng: `27 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Complexity nằm ở lesson tree, thứ tự bài học và association giữa lesson với course

### 6.3. Learning Material Mapping

Tổng: `21 MD`

Nhận xét:

- Mức độ trung bình
- Complexity tăng nếu có nhiều loại học liệu và nhiều rule hiển thị

### 6.4. Class Lifecycle Management

Tổng: `23 MD`

Nhận xét:

- Mức độ trung bình
- Chủ yếu nằm ở state transition và dữ liệu vận hành lớp

### 6.5. Enrollment Management

Tổng: `28 MD`

Nhận xét:

- Là module nặng
- Complexity nằm ở chuyển lớp, trạng thái enrollment và ảnh hưởng sang visibility/progress

### 6.6. Teacher Assignment Management

Tổng: `17 MD`

Nhận xét:

- Mức độ trung bình thấp
- Nghiệp vụ khá rõ, nhưng cần xử lý đúng role và visibility teacher portal

### 6.7. Lesson Visibility & Access Control

Tổng: `29 MD`

Nhận xét:

- Là module nặng nhất trong vertical này
- Complexity nằm ở permission theo enrollment/class/status và logic open/locked/hidden

### 6.8. Class Structure Monitoring Foundation

Tổng: `18 MD`

Nhận xét:

- Mức độ trung bình
- Dữ liệu nền quan trọng cho reporting và quản lý vận hành

## 7. Những module cần chú ý vì chi phối estimate

Ba module chi phối nhiều effort nhất:

1. `Lesson Visibility & Access Control` - 29 MD
2. `Enrollment Management` - 28 MD
3. `Course Syllabus & Lesson Structure` - 27 MD

Tổng 3 module này chiếm:

- `84 MD`
- tương đương khoảng `45.7%` effort của toàn khối `Course / Class / Lesson Structure`

Kết luận:

- Nếu cần giảm scope phase 1, nên giới hạn bớt rule visibility nâng cao, versioning syllabus và xử lý chuyển lớp phức tạp.
- Nếu cần đi nhanh, nên giữ lesson visibility ở mức rule cơ bản trước.

## 8. Những effort chưa tính trong estimate này

Estimate này chưa cộng thêm các phần sau:

- BA/PO clarification
- Solution architecture
- DevOps / CI-CD / môi trường
- Project management
- UAT support mở rộng
- Hypercare sau go-live
- Contingency cho scope mở hoặc thay đổi requirement

## 9. Gợi ý cộng thêm overhead ở level dự án

Đề xuất khi dùng estimate này cho planning tổng:

- Cộng thêm `10%-15%` nếu scope tương đối rõ
- Cộng thêm `15%-20%` nếu requirement còn mở hoặc có nhiều dependency

Ví dụ:

- Base effort: `184 MD`
- Overhead 15%: `27.6 MD`
- Tổng planning effort: khoảng `212 MD`
- Tương đương khoảng `10.58 MM`

## 10. Gợi ý cách dùng với client và nội bộ

### Với client

- Không cần show toàn bộ bảng chi tiết này
- Chỉ cần show:
  - total effort của vertical này
  - effort theo module lớn
  - phần nào là phase 1, phần nào là phase 2

### Với nội bộ

- Dùng bảng này để:
  - xây staffing plan
  - kiểm tra bottleneck backend
  - kiểm tra dependency với assignment, progress và permission
  - theo dõi actual effort sau này

## 11. Kết luận ở bước hiện tại

`Course / Class / Lesson Structure` đã có estimate sơ bộ ở mức đủ dùng cho:

- cost planning ban đầu
- so sánh phương án scope
- chuẩn bị staffing plan
- cộng dồn vào estimate tổng LMS

Kết luận chính:

- Total effort base: `184 MD`
- Tương đương `9.20 MM`
- Nếu cộng overhead 15% thì planning effort khoảng `10.58 MM`
- Effort tập trung mạnh nhất ở `Lesson Visibility & Access Control`, `Enrollment Management`, `Course Syllabus & Lesson Structure`

Tài liệu liên quan:

- [Course / Class / Lesson hybrid breakdown](./12_hybrid-breakdown.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
