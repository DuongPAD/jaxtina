# 21. User / Role / Permission Initial Estimate

## 1. Mục tiêu tài liệu

Tài liệu này đưa ra estimate sơ bộ cho `User / Role / Permission` theo mô hình:

- Module nghiệp vụ
- Design / Frontend / Backend / Testing

Mục tiêu của estimate này:

- Dùng cho planning ban đầu
- Dùng cho BA/PM nhìn phân bổ effort của vertical nền tảng bảo mật và truy cập
- Dùng làm cơ sở cộng dồn estimate tổng cho LMS

## 2. Nguyên tắc estimate trong tài liệu này

- Đơn vị estimate gốc: `man-day`
- Quy đổi tham chiếu: `1 man-month = 20 man-day`
- Estimate này là `sơ bộ`, chưa gồm contingency
- Estimate này giả định:
  - Hệ thống có login chuẩn cho web app và các portal
  - Chưa tính SSO phức tạp, MFA hoặc IAM enterprise nâng cao
  - Chưa tính approval workflow nhiều lớp cho admin action
  - Chưa tính phân quyền multi-tenant/white-label nâng cao
  - Audit log ở mức application governance, chưa phải compliance-grade logging

## 3. Bảng estimate sơ bộ theo module x discipline

| Module | Design | Frontend | Backend | Testing | Total MD |
|---|---:|---:|---:|---:|---:|
| 1. User Account Lifecycle Management | 3 | 6 | 7 | 4 | 20 |
| 2. Authentication & Session Management | 4 | 6 | 9 | 5 | 24 |
| 3. Role Model Management | 3 | 5 | 6 | 3 | 17 |
| 4. Permission Matrix Management | 4 | 6 | 8 | 4 | 22 |
| 5. Access Context Binding | 4 | 6 | 10 | 5 | 25 |
| 6. Runtime Authorization Engine | 4 | 5 | 11 | 6 | 26 |
| 7. Admin Access & Security Governance | 3 | 4 | 7 | 4 | 18 |
| 8. Audit Log & Access Traceability | 3 | 5 | 8 | 4 | 20 |
| **Tổng** | **28** | **43** | **66** | **35** | **172** |

## 4. Quy đổi sơ bộ theo man-month

| Discipline | Man-day | Man-month |
|---|---:|---:|
| Design | 28 | 1.40 |
| Frontend | 43 | 2.15 |
| Backend | 66 | 3.30 |
| Testing | 35 | 1.75 |
| **Tổng** | **172** | **8.60** |

## 5. Cách đọc con số này

`8.60 man-month` là effort cộng gộp của vertical này, không phải timeline thực hiện.

Đây là vertical nền tảng truy cập và governance, nên:

- effort backend cao do authorization logic, context binding và audit
- testing nặng do phải kiểm tra chéo nhiều role và nhiều access context
- phần UI quản trị không phải phần chi phối effort lớn nhất

## 6. Nhận xét theo từng module

### 6.1. User Account Lifecycle Management

Tổng: `20 MD`

Nhận xét:

- Mức độ trung bình
- Chủ yếu là CRUD nhưng có trạng thái tài khoản và rule quản trị

### 6.2. Authentication & Session Management

Tổng: `24 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Nặng ở session lifecycle, reset password và xử lý nhiều client

### 6.3. Role Model Management

Tổng: `17 MD`

Nhận xét:

- Mức độ trung bình thấp
- Khá chuẩn nếu bộ role ổn định

### 6.4. Permission Matrix Management

Tổng: `22 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Tăng effort nếu permission granularity sâu theo module/action

### 6.5. Access Context Binding

Tổng: `25 MD`

Nhận xét:

- Là module nặng
- Complexity nằm ở mapping user với class/course/program/center và đồng bộ với dữ liệu nền

### 6.6. Runtime Authorization Engine

Tổng: `26 MD`

Nhận xét:

- Là module nặng nhất của vertical này
- Complexity nằm ở rule `role + permission + context`, áp dụng cho cả UI và API

### 6.7. Admin Access & Security Governance

Tổng: `18 MD`

Nhận xét:

- Mức độ trung bình
- Phần đáng chú ý là bảo vệ action nhạy cảm và admin-only flow

### 6.8. Audit Log & Access Traceability

Tổng: `20 MD`

Nhận xét:

- Mức độ trung bình
- Quan trọng ở khả năng truy vết đúng hành động và filter tra cứu

## 7. Những module cần chú ý vì chi phối estimate

Ba module chi phối nhiều effort nhất:

1. `Runtime Authorization Engine` - 26 MD
2. `Access Context Binding` - 25 MD
3. `Authentication & Session Management` - 24 MD

Tổng 3 module này chiếm:

- `75 MD`
- tương đương khoảng `43.6%` effort của toàn khối `User / Role / Permission`

Kết luận:

- Nếu cần giảm scope phase 1, nên giữ role model đơn giản, permission matrix vừa phải và tránh custom context quá sâu.
- Nếu cần đi nhanh, nên giữ authorization rule ở mức chuẩn theo class/course trước khi mở rộng theo center hoặc multi-scope phức tạp.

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

- Cộng thêm `10%-15%` nếu role/permission model tương đối rõ
- Cộng thêm `15%-20%` nếu access context phức tạp hoặc còn mở

Ví dụ:

- Base effort: `172 MD`
- Overhead 15%: `25.8 MD`
- Tổng planning effort: khoảng `198 MD`
- Tương đương khoảng `9.89 MM`

## 10. Gợi ý cách dùng với client và nội bộ

### Với client

- Không cần show toàn bộ bảng chi tiết này
- Chỉ cần show:
  - total effort của vertical này
  - phần nào là nền tảng bắt buộc cho phase 1
  - phần nào có thể nâng cao ở phase sau như SSO hoặc governance sâu hơn

### Với nội bộ

- Dùng bảng này để:
  - xây staffing plan
  - nhìn rõ tải backend và testing cross-role
  - xác định dependency với assignment, visibility và dashboard
  - theo dõi actual effort sau này

## 11. Kết luận ở bước hiện tại

`User / Role / Permission` đã có estimate sơ bộ ở mức đủ dùng cho:

- cost planning ban đầu
- so sánh phương án scope
- chuẩn bị staffing plan
- cộng dồn vào estimate tổng LMS

Kết luận chính:

- Total effort base: `172 MD`
- Tương đương `8.60 MM`
- Nếu cộng overhead 15% thì planning effort khoảng `9.89 MM`
- Effort backend và testing chiếm tỷ trọng đáng kể
- Các khu vực nặng nhất là `Runtime Authorization Engine`, `Access Context Binding`, `Authentication & Session Management`

Tài liệu liên quan:

- [User / Role / Permission hybrid breakdown](./20_hybrid-breakdown.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
