# 24. Notification / Integration / Shared Platform Hybrid Breakdown

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Notification / Integration / Shared Platform` theo mô hình hybrid:

- Theo chiều dọc: module nghiệp vụ
- Theo chiều ngang: Design / Frontend / Backend / Testing

Mục tiêu của bước này:

- Tạo khung breakdown đủ chi tiết để chuẩn bị estimate effort
- Tách rõ effort giữa notification, integration, file/media, async jobs và monitoring
- Tránh bỏ sót các phần nền tảng không hiện rõ trên UI nhưng ảnh hưởng mạnh đến delivery

## 2. Cách đọc tài liệu

Mỗi module sẽ được bóc theo 4 nhóm:

- Design
- Frontend
- Backend
- Testing

Ở bước này, các đầu việc mới dừng ở `task group`, chưa đi đến mức estimate từng dòng nhỏ nhất.

## 3. Breakdown theo module

### Module 1. Notification Event & Template Configuration

#### Design

- Thiết kế flow quản lý event và template
- Thiết kế cấu trúc template theo channel
- Thiết kế mapping event -> audience -> channel

#### Frontend

- Xây màn danh sách event/template
- Xây màn tạo/sửa template
- Xây UI bật/tắt trigger
- Xây UI mapping audience/channel

#### Backend

- Thiết kế event/template model
- Xây API CRUD event/template
- Xử lý rule mapping event -> audience -> channel
- Xử lý validate template config

#### Testing

- Test CRUD event/template
- Test trigger enable/disable
- Test mapping audience/channel
- Test validation cấu hình

### Module 2. In-app Notification Delivery

#### Design

- Thiết kế notification center
- Thiết kế read/unread state
- Thiết kế deep link behavior

#### Frontend

- Xây notification center UI
- Xây danh sách notification
- Xây read/unread action
- Xây deep link vào màn liên quan
- Xây filter cơ bản

#### Backend

- Thiết kế notification record model
- Xây API lấy danh sách notification
- Xây API mark as read/unread
- Xử lý user-targeted delivery
- Xử lý deep link metadata

#### Testing

- Test delivery đúng user
- Test read/unread state
- Test deep link
- Test filter cơ bản

### Module 3. External Communication Channel Integration

#### Design

- Thiết kế cấu hình kênh gửi thông báo
- Thiết kế trạng thái gửi thành công/thất bại
- Thiết kế error/retry state cho admin nếu cần

#### Frontend

- Xây UI cấu hình channel nếu có
- Xây UI xem trạng thái gửi cơ bản nếu có

#### Backend

- Xây integration với email/SMS/Zalo provider
- Xử lý payload mapping theo channel
- Xử lý send/retry/failure status
- Xử lý tracking trạng thái gửi cơ bản

#### Testing

- Test gửi theo từng channel
- Test retry/failure flow
- Test mapping payload
- Test tracking trạng thái cơ bản

### Module 4. File & Media Handling Service

#### Design

- Thiết kế flow upload và truy cập file/media
- Thiết kế trạng thái upload thành công/thất bại
- Thiết kế validation rule hiển thị với user

#### Frontend

- Xây upload component dùng chung
- Xây progress/error state của upload
- Xây media/file viewer cơ bản nếu cần
- Xây validate định dạng/dung lượng phía client

#### Backend

- Xây file/media service
- Xử lý upload/download/secure access
- Xử lý metadata file
- Xử lý validation định dạng/dung lượng phía server
- Xử lý storage path/lifecycle cơ bản

#### Testing

- Test upload/download file
- Test audio/video/file type
- Test access control với file/media
- Test lỗi upload và validation

### Module 5. External System Integration Adapter Layer

#### Design

- Thiết kế integration flow tổng quát
- Thiết kế mapping dữ liệu giữa LMS và external system
- Thiết kế trạng thái sync success/failure

#### Frontend

- Xây UI xem trạng thái sync cơ bản nếu có
- Xây UI cấu hình adapter tối thiểu nếu có

#### Backend

- Xây adapter layer cho external API
- Xử lý request/response normalization
- Xử lý mapping user/course/class data
- Xử lý sync/retry/failure logging
- Xử lý extensibility cho nhiều hệ thống ngoài

#### Testing

- Test integration contract
- Test data mapping
- Test sync success/failure
- Test retry/logging

### Module 6. Background Job Orchestration

#### Design

- Thiết kế luồng xử lý job nền
- Thiết kế trạng thái job
- Thiết kế retry/reprocess flow

#### Frontend

- Xây UI xem job status cơ bản nếu có
- Xây action retry/reprocess cơ bản nếu có

#### Backend

- Xây queue/job orchestration
- Xử lý scheduled job nếu có
- Xử lý retry mechanism
- Xử lý job status tracking
- Xử lý dependency cơ bản giữa các job

#### Testing

- Test queue/job flow
- Test retry/reprocess
- Test scheduled job
- Test failure handling

### Module 7. Export & Operational Logging Foundation

#### Design

- Thiết kế export flow cơ bản
- Thiết kế log view/filter cơ bản
- Thiết kế trạng thái export success/failure

#### Frontend

- Xây export action UI
- Xây log listing/filter UI
- Xây hiển thị trạng thái export/log cơ bản

#### Backend

- Xây export service cơ bản
- Xây logging model cho notification/integration/job
- Xây API query log
- Xử lý export generation và trace log

#### Testing

- Test export flow
- Test log recording/query
- Test filter log
- Test error case của export

### Module 8. Technical Monitoring & Failure Handling

#### Design

- Thiết kế trạng thái lỗi kỹ thuật cần theo dõi
- Thiết kế màn theo dõi failure cơ bản
- Thiết kế hành động retry/escalation nếu có

#### Frontend

- Xây UI failed item list
- Xây filter theo loại lỗi/job/integration
- Xây action retry cơ bản

#### Backend

- Xây failure tracking model
- Xử lý failed notification/job/integration registry
- Xử lý retry/reprocess hook
- Xử lý technical alert cơ bản nếu có

#### Testing

- Test failure logging
- Test failed item visibility
- Test retry/reprocess
- Test consistency giữa monitoring view và dữ liệu log/job

## 4. Nhìn theo discipline tổng hợp

### Design

Design effort tập trung mạnh vào:

- Flow cấu hình notification
- Flow upload/file access
- Flow integration/job/failure monitoring
- Cách biểu đạt trạng thái async và lỗi kỹ thuật

Điểm cần lưu ý:

- Design ở vertical này chủ yếu là flow trạng thái hơn là giao diện business.

### Frontend

Frontend effort tập trung mạnh vào:

- Notification center
- Upload component dùng chung
- Các màn cấu hình/log/monitoring cơ bản

Điểm cần lưu ý:

- Phần UI không quá nhiều, nhưng có các component dùng chung quan trọng như upload và notification center.

### Backend

Backend effort tập trung mạnh vào:

- Notification service
- Provider integration
- File/media service
- External adapter layer
- Async job orchestration
- Logging/monitoring foundation

Điểm cần lưu ý:

- Đây là vertical có tỷ trọng backend/platform rất cao.
- File/media, integration và job orchestration là ba khu vực chi phối effort nhiều nhất.

### Testing

Testing effort tập trung mạnh vào:

- Async flow
- Retry/failure flow
- File/media handling
- Integration contract
- Notification delivery correctness

Điểm cần lưu ý:

- Testing cần bám cả happy path lẫn failure path, không chỉ kiểm tra UI.

## 5. Những dependency lớn cần ghi nhớ

- Event & Template là nền cho In-app Notification và External Communication.
- File & Media là service dùng chung cho assignment, lesson content và feedback.
- External Integration và External Communication thường phụ thuộc Background Job Orchestration để ổn định.
- Export/Logging và Monitoring phụ thuộc dữ liệu sinh ra từ toàn bộ các module còn lại.

## 6. Kết luận ở bước hiện tại

`Notification / Integration / Shared Platform` hiện đã được bóc đến mức đủ để gán effort sơ bộ.

Kết luận chính:

- Cấu trúc hybrid đã đủ rõ cho BA/PM estimate.
- `File & Media Handling Service`, `External System Integration Adapter Layer`, `Background Job Orchestration` là các phần cần estimate cẩn thận nhất.
- Effort backend và testing sẽ cao hơn cảm nhận ban đầu nếu chỉ nhìn vào notification center hay vài màn cấu hình.

Tài liệu liên quan:

- [Notification / Integration / Shared Platform modules](./23_modules.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
