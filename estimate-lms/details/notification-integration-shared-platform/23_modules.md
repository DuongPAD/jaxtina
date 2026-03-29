# 23. Notification / Integration / Shared Platform Modules

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Notification / Integration / Shared Platform` từ mức scope nghiệp vụ sang mức `module con / epic` để phục vụ estimate.

Đây là lớp trung gian giữa:

- Scope nghiệp vụ tổng quan
- Breakdown theo Design / Frontend / Backend / Testing

## 2. Nguyên tắc bóc module

Module được chia theo các tiêu chí:

- Có ý nghĩa nghiệp vụ hoặc kỹ thuật rõ ràng
- Tách được phần user-facing và platform-facing
- Có thể map sang Student App, Teacher Portal, Manager Portal, Core System
- Có thể estimate tương đối độc lập

## 3. Cấu trúc module tổng thể

Khối `Notification / Integration / Shared Platform` nên được chia thành 8 module con:

1. Notification Event & Template Configuration
2. In-app Notification Delivery
3. External Communication Channel Integration
4. File & Media Handling Service
5. External System Integration Adapter Layer
6. Background Job Orchestration
7. Export & Operational Logging Foundation
8. Technical Monitoring & Failure Handling

## 4. Chi tiết từng module

### Module 1. Notification Event & Template Configuration

Mục tiêu:

- Quản lý event, audience, channel và template của thông báo.

Phạm vi chính:

- Danh sách event
- Template theo kênh
- Bật/tắt trigger
- Mapping event -> audience -> channel
- Rule nội dung cơ bản

Thuộc hệ thống nào:

- Manager / Academic Portal
- Admin Portal
- Core System

### Module 2. In-app Notification Delivery

Mục tiêu:

- Hiển thị thông báo trong hệ thống cho từng vai trò người dùng.

Phạm vi chính:

- Notification center
- Danh sách thông báo
- Read/unread state
- Deep link vào màn liên quan
- Filter cơ bản

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Manager Portal
- Core System

### Module 3. External Communication Channel Integration

Mục tiêu:

- Gửi thông báo ra các kênh ngoài hệ thống.

Phạm vi chính:

- Email provider integration
- SMS provider integration
- Zalo/push integration nếu có
- Retry/error handling cơ bản
- Delivery status tracking cơ bản

Thuộc hệ thống nào:

- Core System
- External providers

### Module 4. File & Media Handling Service

Mục tiêu:

- Xử lý file/media dùng chung cho toàn hệ thống.

Phạm vi chính:

- Upload file
- File metadata
- Truy cập file an toàn
- Audio/video support cơ bản
- Validation dung lượng/định dạng

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Core System

### Module 5. External System Integration Adapter Layer

Mục tiêu:

- Tạo nền tích hợp với hệ thống ngoài theo hướng có thể mở rộng.

Phạm vi chính:

- Adapter/API connector
- Mapping dữ liệu giữa hệ thống
- Đồng bộ user/course/class nếu có
- Xử lý request/response chuẩn hóa
- Retry và log cơ bản cho integration

Thuộc hệ thống nào:

- Core System
- External systems

### Module 6. Background Job Orchestration

Mục tiêu:

- Điều phối các tác vụ nền của hệ thống.

Phạm vi chính:

- Queue/job runner
- Retry mechanism
- Scheduled jobs nếu có
- Job status tracking
- Job dependency cơ bản

Thuộc hệ thống nào:

- Core System
- Platform services

### Module 7. Export & Operational Logging Foundation

Mục tiêu:

- Tạo nền export dữ liệu và log vận hành ở mức ứng dụng.

Phạm vi chính:

- Export CSV/Excel cơ bản
- Log notification/integration/job
- Search/filter log cơ bản
- Trace operational event

Thuộc hệ thống nào:

- Manager Portal
- Admin Portal
- Core System

### Module 8. Technical Monitoring & Failure Handling

Mục tiêu:

- Theo dõi lỗi kỹ thuật nền và xử lý failure cơ bản.

Phạm vi chính:

- Theo dõi failed job
- Theo dõi failed notification/integration
- Retry/reprocess cơ bản
- Alert kỹ thuật cơ bản nếu có

Thuộc hệ thống nào:

- Admin Portal
- Core System

## 5. Mapping theo vai trò sản phẩm

### Student App

Các module liên quan trực tiếp:

- Module 2. In-app Notification Delivery
- Module 4. File & Media Handling Service

### Teacher Portal

Các module liên quan trực tiếp:

- Module 2. In-app Notification Delivery
- Module 4. File & Media Handling Service

### Manager / Academic Portal

Các module liên quan trực tiếp:

- Module 1. Notification Event & Template Configuration
- Module 2. In-app Notification Delivery
- Module 7. Export & Operational Logging Foundation

### Admin Portal / Core System

Các module liên quan trực tiếp:

- Module 1 đến Module 8

## 6. Phụ thuộc quan trọng giữa các module

- Module 1 là nền cho Module 2 và Module 3.
- Module 3 và Module 5 thường phụ thuộc Module 6 để xử lý async/retry ổn định.
- Module 4 là service dùng chung cho assignment, lesson content và feedback attachment.
- Module 7 và Module 8 phụ thuộc dữ liệu log/event từ các module còn lại.

## 7. Độ phức tạp tương đối sơ bộ

| Module | Độ phức tạp sơ bộ | Ghi chú |
|---|---|---|
| Notification Event & Template Configuration | M | Chủ yếu cấu hình nhưng nhiều mapping |
| In-app Notification Delivery | M | Có UI nhưng nghiệp vụ khá chuẩn |
| External Communication Channel Integration | M/L | Tăng complexity theo số kênh/provider |
| File & Media Handling Service | L | Dùng chung toàn hệ thống, ảnh hưởng mạnh |
| External System Integration Adapter Layer | L | Complexity phụ thuộc số hệ thống ngoài |
| Background Job Orchestration | M/L | Là nền cho async processing và retry |
| Export & Operational Logging Foundation | M | Quan trọng nhưng phạm vi có thể kiểm soát |
| Technical Monitoring & Failure Handling | M/L | Phụ thuộc độ sâu monitoring và reprocess |

## 8. Kết luận ở bước hiện tại

Đã bóc `Notification / Integration / Shared Platform` thành 8 module con đủ rõ để sang bước breakdown theo discipline.

Kết luận chính:

- `File & Media Handling Service`, `External System Integration Adapter Layer`, `Background Job Orchestration` là các module cần chú ý sớm.
- Cần tách rõ `notification` với `integration` và `platform service` để estimate đúng.
- Đây là vertical có phần backend/platform chi phối rõ rệt hơn phần UI.

Tài liệu liên quan:

- [Notification / Integration / Shared Platform scope](./22_scope.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
