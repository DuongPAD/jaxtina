# 17. Learning Progress & Dashboard Initial Estimate

## 1. Mục tiêu tài liệu

Tài liệu này đưa ra estimate sơ bộ cho `Learning Progress & Dashboard` theo mô hình:

- Module nghiệp vụ
- Design / Frontend / Backend / Testing

Mục tiêu của estimate này:

- Dùng cho planning ban đầu
- Dùng cho BA/PM nhìn phân bổ effort của vertical dữ liệu và quản trị
- Dùng làm cơ sở cộng dồn estimate tổng cho LMS

## 2. Nguyên tắc estimate trong tài liệu này

- Đơn vị estimate gốc: `man-day`
- Quy đổi tham chiếu: `1 man-month = 20 man-day`
- Estimate này là `sơ bộ`, chưa gồm contingency
- Estimate này giả định:
  - Dữ liệu đầu vào từ assignment, lesson, class, enrollment đã được xây đúng nền
  - Chưa tính BI platform riêng hoặc data warehouse riêng
  - Chưa tính analytics real-time nâng cao
  - Chưa tính machine learning / predictive analytics
  - Dashboard và reporting ở mức operational + management cơ bản đến trung bình

## 3. Bảng estimate sơ bộ theo module x discipline

| Module | Design | Frontend | Backend | Testing | Total MD |
|---|---:|---:|---:|---:|---:|
| 1. Progress Data Aggregation Foundation | 3 | 1 | 9 | 4 | 17 |
| 2. Progress Calculation Engine | 4 | 1 | 11 | 5 | 21 |
| 3. Student Progress Dashboard | 4 | 7 | 6 | 4 | 21 |
| 4. Teacher Class Progress Dashboard | 4 | 8 | 7 | 4 | 23 |
| 5. Academic Operations Monitoring Dashboard | 4 | 8 | 8 | 4 | 24 |
| 6. Management KPI Dashboard | 5 | 9 | 9 | 5 | 28 |
| 7. Alert & Risk Signal Engine | 4 | 4 | 9 | 5 | 22 |
| 8. Drill-down & Reporting View | 4 | 8 | 10 | 5 | 27 |
| **Tổng** | **32** | **46** | **69** | **36** | **183** |

## 4. Quy đổi sơ bộ theo man-month

| Discipline | Man-day | Man-month |
|---|---:|---:|
| Design | 32 | 1.60 |
| Frontend | 46 | 2.30 |
| Backend | 69 | 3.45 |
| Testing | 36 | 1.80 |
| **Tổng** | **183** | **9.15** |

## 5. Cách đọc con số này

`9.15 man-month` là effort cộng gộp của vertical này, không phải timeline thực hiện.

Đây là vertical có một đặc điểm khác hai vertical trước:

- số lượng màn hình không quá nhiều,
- nhưng effort backend, metric logic và reporting query rất đáng kể,
- testing cũng nặng vì phải kiểm chứng độ đúng của số liệu chứ không chỉ kiểm tra flow màn hình.

## 6. Nhận xét theo từng module

### 6.1. Progress Data Aggregation Foundation

Tổng: `17 MD`

Nhận xét:

- Mức độ trung bình
- Nặng chủ yếu ở backend do phải gom dữ liệu từ nhiều nguồn

### 6.2. Progress Calculation Engine

Tổng: `21 MD`

Nhận xét:

- Là module nền logic
- Complexity nằm ở rule tính progress/completion/performance theo nhiều cấp dữ liệu

### 6.3. Student Progress Dashboard

Tổng: `21 MD`

Nhận xét:

- Mức độ trung bình
- Phần quan trọng là hiển thị rõ tiến độ, overdue và kết quả gần đây

### 6.4. Teacher Class Progress Dashboard

Tổng: `23 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Nhiều hành động theo dõi lớp và học viên cần can thiệp

### 6.5. Academic Operations Monitoring Dashboard

Tổng: `24 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Tăng effort ở phần grouping rủi ro, backlog và góc nhìn vận hành

### 6.6. Management KPI Dashboard

Tổng: `28 MD`

Nhận xét:

- Là dashboard nặng nhất về mặt hiển thị quản trị
- Complexity nằm ở KPI tổng hợp, trend, comparison và aggregation nhiều cấp

### 6.7. Alert & Risk Signal Engine

Tổng: `22 MD`

Nhận xét:

- Nặng ở logic backend và kiểm thử rule
- Dễ bị underestimate nếu chỉ nhìn phần badge/cảnh báo trên UI

### 6.8. Drill-down & Reporting View

Tổng: `27 MD`

Nhận xét:

- Là module nặng
- Complexity nằm ở query chi tiết, filter, export và nhất quán với dashboard tổng hợp

## 7. Những module cần chú ý vì chi phối estimate

Ba module chi phối nhiều effort nhất:

1. `Management KPI Dashboard` - 28 MD
2. `Drill-down & Reporting View` - 27 MD
3. `Academic Operations Monitoring Dashboard` - 24 MD

Tổng 3 module này chiếm:

- `79 MD`
- tương đương khoảng `43.2%` effort của toàn khối `Learning Progress & Dashboard`

Kết luận:

- Nếu cần giảm scope phase 1, nên giới hạn bớt comparison view, export sâu, drill-down nhiều lớp và alert nâng cao.
- Nếu cần đi nhanh, nên ưu tiên KPI cơ bản và drill-down ở mức 1-2 lớp dữ liệu.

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

- Cộng thêm `10%-15%` nếu rule metric tương đối rõ
- Cộng thêm `15%-20%` nếu progress rule, KPI definition hoặc reporting scope còn mở

Ví dụ:

- Base effort: `183 MD`
- Overhead 15%: `27.45 MD`
- Tổng planning effort: khoảng `210 MD`
- Tương đương khoảng `10.52 MM`

## 10. Gợi ý cách dùng với client và nội bộ

### Với client

- Không cần show toàn bộ bảng chi tiết này
- Chỉ cần show:
  - total effort của vertical này
  - effort theo module lớn
  - KPI nào thuộc phase 1, KPI nào để phase 2

### Với nội bộ

- Dùng bảng này để:
  - xây staffing plan
  - nhìn rõ tải backend/reporting
  - xác định phụ thuộc vào dữ liệu từ vertical trước
  - theo dõi actual effort sau này

## 11. Kết luận ở bước hiện tại

`Learning Progress & Dashboard` đã có estimate sơ bộ ở mức đủ dùng cho:

- cost planning ban đầu
- so sánh phương án scope
- chuẩn bị staffing plan
- cộng dồn vào estimate tổng LMS

Kết luận chính:

- Total effort base: `183 MD`
- Tương đương `9.15 MM`
- Nếu cộng overhead 15% thì planning effort khoảng `10.52 MM`
- Effort backend và testing chiếm tỷ trọng lớn hơn cảm nhận ban đầu
- Các khu vực nặng nhất là `Management KPI Dashboard`, `Drill-down & Reporting View`, `Academic Operations Monitoring Dashboard`

Tài liệu liên quan:

- [Learning Progress & Dashboard hybrid breakdown](./16_hybrid-breakdown.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
