# 09. Assignment & Assessment Initial Estimate

## 1. Mục tiêu tài liệu

Tài liệu này đưa ra estimate sơ bộ cho `Assignment & Assessment` theo mô hình:

- Module nghiệp vụ
- Design / Frontend / Backend / Testing

Mục tiêu của estimate này:

- Dùng cho planning ban đầu
- Dùng cho BA/PM nhìn phân bổ effort
- Dùng làm baseline để mở rộng estimate cho các vertical khác

## 2. Nguyên tắc estimate trong tài liệu này

- Đơn vị estimate gốc: `man-day`
- Quy đổi tham chiếu: `1 man-month = 20 man-day`
- Estimate này là `sơ bộ`, chưa gồm contingency
- Estimate này giả định:
  - Web app cho học viên và portal cho giáo viên/quản lý cùng dùng chung core backend
  - Chưa tính mobile app native
  - Chưa tính multi-tenant/white-label nâng cao
  - Chưa tính AI grading hoặc anti-cheating phức tạp
  - Có 4 loại assignment chính: quiz, writing, speaking, file assignment

## 3. Bảng estimate sơ bộ theo module x discipline

| Module | Design | Frontend | Backend | Testing | Total MD |
|---|---:|---:|---:|---:|---:|
| 1. Assignment Definition & Configuration | 4 | 7 | 8 | 4 | 23 |
| 2. Assignment Distribution | 3 | 5 | 6 | 3 | 17 |
| 3. Student Assignment Inbox & Detail | 3 | 6 | 5 | 3 | 17 |
| 4. Submission Handling | 5 | 10 | 12 | 6 | 33 |
| 5. Quiz Engine | 6 | 12 | 14 | 7 | 39 |
| 6. Manual Grading & Feedback | 6 | 11 | 13 | 7 | 37 |
| 7. Result Publication & Progress Update | 3 | 5 | 7 | 3 | 18 |
| 8. Assignment Monitoring & Operations | 4 | 7 | 9 | 4 | 24 |
| **Tổng** | **34** | **63** | **74** | **37** | **208** |

## 4. Quy đổi sơ bộ theo man-month

| Discipline | Man-day | Man-month |
|---|---:|---:|
| Design | 34 | 1.70 |
| Frontend | 63 | 3.15 |
| Backend | 74 | 3.70 |
| Testing | 37 | 1.85 |
| **Tổng** | **208** | **10.40** |

## 5. Cách đọc con số này

`10.40 man-month` ở đây là effort cộng gộp, không phải timeline thực hiện.

Ví dụ:

- Nếu có 1 FE, 1 BE, 1 QA làm tuần tự thì timeline sẽ dài.
- Nếu có team song song hơn thì timeline có thể rút xuống, nhưng vẫn chịu dependency giữa design, backend, frontend, testing.

Vì vậy:

- `man-month` dùng để tính effort và cost
- `timeline` cần tính thêm theo staffing plan và dependency

## 6. Nhận xét theo từng module

### 6.1. Assignment Definition & Configuration

Tổng: `23 MD`

Nhận xét:

- Mức độ trung bình
- Complexity chủ yếu nằm ở form động và business rule theo loại assignment

### 6.2. Assignment Distribution

Tổng: `17 MD`

Nhận xét:

- Mức độ trung bình thấp
- Complexity đến từ publish window, target class/group và notification trigger

### 6.3. Student Assignment Inbox & Detail

Tổng: `17 MD`

Nhận xét:

- UI không quá phức tạp
- Cần xử lý tốt trạng thái và permission theo user context

### 6.4. Submission Handling

Tổng: `33 MD`

Nhận xét:

- Là module nặng
- Complexity nằm ở file/audio/video upload, trạng thái nộp bài, resubmission và validation

### 6.5. Quiz Engine

Tổng: `39 MD`

Nhận xét:

- Là một trong các module nặng nhất
- Complexity nằm ở question flow, attempt handling, auto-grade, timer, edge case submit

### 6.6. Manual Grading & Feedback

Tổng: `37 MD`

Nhận xét:

- Là module nặng tương đương quiz
- Complexity nằm ở rubric, feedback, workflow save draft/publish, permission và audit

### 6.7. Result Publication & Progress Update

Tổng: `18 MD`

Nhận xét:

- Mức độ trung bình
- Phần đáng chú ý là đồng bộ trạng thái kết quả sang progress/reporting

### 6.8. Assignment Monitoring & Operations

Tổng: `24 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Complexity phụ thuộc độ sâu dashboard, filter, metric calculation và export

## 7. Những module cần chú ý vì chi phối estimate

Ba module chi phối nhiều effort nhất:

1. `Quiz Engine` - 39 MD
2. `Manual Grading & Feedback` - 37 MD
3. `Submission Handling` - 33 MD

Tổng 3 module này chiếm:

- `109 MD`
- tương đương khoảng `52%` effort của toàn khối `Assignment & Assessment`

Kết luận:

- Nếu cần giảm scope phase 1, nên tối ưu hoặc giới hạn 3 module này trước.
- Nếu phase 1 cần đi nhanh, có thể cắt bớt các capability nâng cao ở quiz, submission và grading.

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
- Cộng thêm `15%-20%` nếu requirement còn mở hoặc có nhiều tích hợp

Ví dụ:

- Base effort: `208 MD`
- Overhead 15%: `31.2 MD`
- Tổng planning effort: khoảng `239 MD`
- Tương đương khoảng `11.95 MM`

## 10. Gợi ý cách dùng với client và nội bộ

### Với client

- Không cần show toàn bộ bảng chi tiết này
- Chỉ cần show:
  - total effort của Assignment & Assessment
  - effort theo module lớn
  - phần nào là phase 1, phần nào là phase 2

### Với nội bộ

- Dùng bảng này để:
  - phân bổ nguồn lực
  - xây staffing plan
  - kiểm tra bottleneck backend/frontend/QA
  - theo dõi actual effort sau này

## 11. Kết luận ở bước hiện tại

`Assignment & Assessment` đã có estimate sơ bộ ở mức đủ dùng cho:

- cost planning ban đầu
- so sánh phương án scope
- chuẩn bị staffing plan

Kết luận chính:

- Total effort base: `208 MD`
- Tương đương `10.40 MM`
- Nếu cộng overhead 15% thì planning effort khoảng `11.95 MM`
- Effort tập trung mạnh nhất ở `Quiz Engine`, `Manual Grading & Feedback`, `Submission Handling`

## 12. Bước tiếp theo

Có 2 hướng tiếp theo hợp lý:

1. Lấy `Assignment & Assessment` làm mẫu, tiếp tục bóc `Course / Class / Lesson Structure`
2. Quay lại tinh chỉnh estimate cho 3 module nặng nhất bằng cách bóc task nhỏ hơn

Khuyến nghị:

- Nếu mục tiêu là ra estimate tổng cho LMS nhanh: làm hướng 1
- Nếu mục tiêu là ra estimate rất sát cho phase 1: làm hướng 2 trước

Tài liệu liên quan:

- [Assignment & Assessment hybrid breakdown](./08_assignment-assessment-hybrid-breakdown.md)
- [Tracking and next steps](../00_tracking-and-next-steps.md)
