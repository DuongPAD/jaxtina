# 25. Notification / Integration / Shared Platform Initial Estimate

## 1. Mục tiêu tài liệu

Tài liệu này đưa ra estimate sơ bộ cho `Notification / Integration / Shared Platform` theo mô hình:

- Module nghiệp vụ
- Design / Frontend / Backend / Testing

Mục tiêu của estimate này:

- Dùng cho planning ban đầu
- Dùng cho BA/PM nhìn phân bổ effort của vertical nền tảng dùng chung
- Dùng làm cơ sở cộng dồn estimate tổng cho LMS

## 2. Nguyên tắc estimate trong tài liệu này

- Đơn vị estimate gốc: `man-day`
- Quy đổi tham chiếu: `1 man-month = 20 man-day`
- Estimate này là `sơ bộ`, chưa gồm contingency
- Estimate này giả định:
  - Kênh thông báo phase đầu gồm in-app + email, các kênh khác ở mức tùy chọn
  - Integration ngoài ở mức cơ bản đến trung bình, chưa gồm mạng lưới adapter phức tạp
  - File/media ở mức phục vụ học liệu, assignment, speaking/audio cơ bản
  - Chưa tính video streaming chuyên sâu hoặc media processing nâng cao
  - Chưa tính observability enterprise-grade hoặc DevOps platform riêng

## 3. Bảng estimate sơ bộ theo module x discipline

| Module | Design | Frontend | Backend | Testing | Total MD |
|---|---:|---:|---:|---:|---:|
| 1. Notification Event & Template Configuration | 3 | 5 | 7 | 4 | 19 |
| 2. In-app Notification Delivery | 3 | 6 | 6 | 4 | 19 |
| 3. External Communication Channel Integration | 3 | 2 | 9 | 5 | 19 |
| 4. File & Media Handling Service | 4 | 7 | 11 | 6 | 28 |
| 5. External System Integration Adapter Layer | 4 | 2 | 11 | 6 | 23 |
| 6. Background Job Orchestration | 3 | 2 | 10 | 5 | 20 |
| 7. Export & Operational Logging Foundation | 3 | 4 | 8 | 4 | 19 |
| 8. Technical Monitoring & Failure Handling | 3 | 4 | 8 | 5 | 20 |
| **Tổng** | **26** | **32** | **70** | **39** | **167** |

## 4. Quy đổi sơ bộ theo man-month

| Discipline | Man-day | Man-month |
|---|---:|---:|
| Design | 26 | 1.30 |
| Frontend | 32 | 1.60 |
| Backend | 70 | 3.50 |
| Testing | 39 | 1.95 |
| **Tổng** | **167** | **8.35** |

## 5. Cách đọc con số này

`8.35 man-month` là effort cộng gộp của vertical này, không phải timeline thực hiện.

Đây là vertical có đặc điểm:

- UI không quá nhiều
- backend/platform chiếm tỷ trọng lớn
- testing phải kiểm tra nhiều failure path, retry path và async path

Vì vậy nếu chỉ nhìn các màn hình như notification center hoặc config screen thì sẽ dễ estimate thấp hơn thực tế.

## 6. Nhận xét theo từng module

### 6.1. Notification Event & Template Configuration

Tổng: `19 MD`

Nhận xét:

- Mức độ trung bình
- Nặng ở mapping event, audience và channel hơn là giao diện

### 6.2. In-app Notification Delivery

Tổng: `19 MD`

Nhận xét:

- Mức độ trung bình
- Phần quan trọng là delivery đúng user, read/unread state và deep link

### 6.3. External Communication Channel Integration

Tổng: `19 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Effort chủ yếu ở backend/provider mapping và retry handling

### 6.4. File & Media Handling Service

Tổng: `28 MD`

Nhận xét:

- Là module nặng nhất của vertical này
- Complexity nằm ở upload/download, secure access, file validation và khả năng phục vụ nhiều vertical khác

### 6.5. External System Integration Adapter Layer

Tổng: `23 MD`

Nhận xét:

- Là module nặng
- Complexity nằm ở adapter extensibility, data mapping và failure/retry logic

### 6.6. Background Job Orchestration

Tổng: `20 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Đây là nền cho xử lý async ổn định của notification và integration

### 6.7. Export & Operational Logging Foundation

Tổng: `19 MD`

Nhận xét:

- Mức độ trung bình
- Nặng ở trace log và export service hơn là UI

### 6.8. Technical Monitoring & Failure Handling

Tổng: `20 MD`

Nhận xét:

- Mức độ trung bình đến khá
- Quan trọng ở khả năng theo dõi failed item và retry/reprocess

## 7. Những module cần chú ý vì chi phối estimate

Ba module chi phối nhiều effort nhất:

1. `File & Media Handling Service` - 28 MD
2. `External System Integration Adapter Layer` - 23 MD
3. `Background Job Orchestration` - 20 MD

Tổng 3 module này chiếm:

- `71 MD`
- tương đương khoảng `42.5%` effort của toàn khối `Notification / Integration / Shared Platform`

Kết luận:

- Nếu cần giảm scope phase 1, nên giới hạn số channel thông báo, số integration adapter và độ sâu monitoring.
- Nếu cần đi nhanh, nên ưu tiên in-app + email + file service cơ bản + job orchestration tối thiểu.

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

- Cộng thêm `10%-15%` nếu số channel và integration tương đối rõ
- Cộng thêm `15%-20%` nếu integration dependency còn mở hoặc file/media requirement còn biến động

Ví dụ:

- Base effort: `167 MD`
- Overhead 15%: `25.05 MD`
- Tổng planning effort: khoảng `192 MD`
- Tương đương khoảng `9.60 MM`

## 10. Gợi ý cách dùng với client và nội bộ

### Với client

- Không cần show toàn bộ bảng chi tiết này
- Chỉ cần show:
  - total effort của vertical nền tảng dùng chung
  - phần nào là bắt buộc cho phase 1
  - phần nào có thể nâng cấp sau như đa kênh notification, monitoring sâu, integration phức tạp

### Với nội bộ

- Dùng bảng này để:
  - nhìn rõ tải backend/platform
  - xác định dependency với assignment, lesson content, reporting
  - theo dõi actual effort cho các service dùng chung
  - chuẩn bị staffing cho async/integration work

## 11. Kết luận ở bước hiện tại

`Notification / Integration / Shared Platform` đã có estimate sơ bộ ở mức đủ dùng cho:

- cost planning ban đầu
- so sánh phương án scope
- chuẩn bị staffing plan
- cộng dồn vào estimate tổng LMS

Kết luận chính:

- Total effort base: `167 MD`
- Tương đương `8.35 MM`
- Nếu cộng overhead 15% thì planning effort khoảng `9.60 MM`
- Đây là vertical backend/platform-heavy rõ rệt
- Các khu vực nặng nhất là `File & Media Handling Service`, `External System Integration Adapter Layer`, `Background Job Orchestration`

Tài liệu liên quan:

- [Notification / Integration / Shared Platform hybrid breakdown](./24_hybrid-breakdown.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
