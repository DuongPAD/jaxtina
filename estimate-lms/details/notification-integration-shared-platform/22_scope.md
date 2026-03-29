# 22. Notification / Integration / Shared Platform Scope

## 1. Mục tiêu tài liệu

Tài liệu này bóc tách scope nghiệp vụ của khối `Notification / Integration / Shared Platform`.

Đây là khối hạ tầng dùng chung giúp LMS:

- gửi thông báo đúng người, đúng thời điểm,
- kết nối với các hệ thống bên ngoài,
- xử lý file/media và các dịch vụ nền,
- vận hành ổn định như một nền tảng chứ không chỉ là tập hợp các màn hình.

## 2. Vì sao khối này cần làm sau các vertical nghiệp vụ chính

Các vertical trước đã làm rõ:

- bài tập và chấm bài,
- cấu trúc course/class/lesson,
- progress/dashboard,
- user/role/permission.

`Notification / Integration / Shared Platform` là lớp dùng chung để các vertical đó hoạt động trơn tru trong môi trường thực tế.

Nếu không bóc rõ khối này:

- estimate backend và DevOps dễ thiếu effort,
- notification flow dễ bị xem nhẹ,
- integration dependency dễ làm trượt timeline,
- file/media handling dễ phát sinh chi phí và rủi ro vận hành.

## 3. Mục tiêu nghiệp vụ của khối này

Khối này cần giải được các bài toán sau:

- Gửi thông báo học tập và vận hành tới đúng người dùng
- Hỗ trợ tích hợp dữ liệu với hệ thống ngoài
- Quản lý file, media và tài nguyên dùng chung
- Tạo nền cho reporting export, background jobs và vận hành kỹ thuật
- Giảm coupling giữa các vertical nghiệp vụ và các dịch vụ ngoài

## 4. Các khái niệm cốt lõi cần phân biệt

### 4.1. Notification

Là thông điệp được gửi tới user từ hệ thống.

Có thể bao gồm:

- thông báo trong hệ thống
- email
- SMS
- Zalo/push nếu có

### 4.2. Trigger Event

Là sự kiện sinh ra thông báo hoặc workflow nền.

Ví dụ:

- giao bài tập
- sắp đến hạn nộp
- đã chấm bài
- lớp được gán giáo viên
- user được cấp quyền

### 4.3. Integration

Là kết nối giữa LMS với hệ thống ngoài.

Ví dụ:

- CRM/ERP
- hệ thống học phí
- lịch học
- SSO
- email/SMS provider

### 4.4. Shared Platform Service

Là các dịch vụ dùng chung cho nhiều vertical.

Ví dụ:

- file storage
- media delivery
- background jobs
- search/filter service
- export service

### 4.5. Asynchronous Processing

Là các xử lý nền không cần trả kết quả ngay cho người dùng.

Ví dụ:

- gửi thông báo
- xử lý file
- đồng bộ dữ liệu
- tổng hợp export

## 5. Actor chính

### 5.1. Học viên

Các nhu cầu chính:

- Nhận thông báo bài tập, kết quả, deadline, thay đổi liên quan đến lớp học
- Truy cập file/học liệu ổn định

### 5.2. Giáo viên

Các nhu cầu chính:

- Nhận thông báo về bài nộp, lớp học, yêu cầu chấm bài
- Truy cập tài nguyên và file liên quan đến giảng dạy

### 5.3. Học vụ / Academic Operations

Các nhu cầu chính:

- Nhận thông báo vận hành
- Theo dõi đồng bộ dữ liệu và các trạng thái lỗi nếu có

### 5.4. Quản lý / Manager

Các nhu cầu chính:

- Nhận thông báo các tín hiệu quản trị quan trọng
- Truy cập báo cáo hoặc export khi cần

### 5.5. Admin / Technical Operations

Các nhu cầu chính:

- Cấu hình thông báo
- Quản lý integration endpoint/rule
- Theo dõi job nền, lỗi đồng bộ, lỗi file/media

## 6. Lifecycle nghiệp vụ cấp cao

Một lifecycle điển hình của khối này gồm:

1. Một vertical nghiệp vụ sinh ra event
2. Event được chuyển đến notification/integration/shared service
3. Hệ thống xử lý rule gửi thông báo hoặc đồng bộ
4. Hệ thống gọi provider hoặc hệ thống ngoài nếu cần
5. Kết quả được ghi nhận thành công/thất bại
6. Hệ thống cho phép retry, theo dõi log hoặc xử lý lỗi nếu cần

## 7. Scope nghiệp vụ chính

Khối `Notification / Integration / Shared Platform` nên được hiểu là gồm 7 mảng chính.

### 7.1. Notification Event & Template Management

Mục tiêu:

- Quản lý loại thông báo, template và trigger event.

Phạm vi chính:

- Danh sách event gửi thông báo
- Template nội dung theo từng kênh
- Rule bật/tắt thông báo
- Mapping event -> audience -> channel

### 7.2. In-app Notification Center

Mục tiêu:

- Hiển thị thông báo trong hệ thống cho người dùng.

Phạm vi chính:

- Danh sách thông báo
- Trạng thái đã đọc/chưa đọc
- Deep link vào màn liên quan
- Filter cơ bản nếu có

### 7.3. External Communication Integration

Mục tiêu:

- Gửi thông báo ra các kênh ngoài hệ thống.

Phạm vi chính:

- Email integration
- SMS integration
- Zalo/push integration nếu có
- Retry/error handling cơ bản

### 7.4. File / Media Storage Service

Mục tiêu:

- Quản lý upload, lưu trữ và truy cập file/media dùng chung.

Phạm vi chính:

- Upload file
- Lưu trữ file
- Truy cập file/media an toàn
- Quản lý metadata file
- Rule dung lượng/định dạng

### 7.5. External System Integration Foundation

Mục tiêu:

- Tạo nền tích hợp với các hệ thống ngoài.

Phạm vi chính:

- Đồng bộ user/course/class nếu cần
- Đồng bộ trạng thái hoặc dữ liệu học tập nếu cần
- API integration adapter
- Mapping dữ liệu giữa hệ thống

### 7.6. Background Jobs & Async Processing

Mục tiêu:

- Xử lý các tác vụ nền ổn định và có thể theo dõi.

Phạm vi chính:

- Queue/job processing
- Retry job
- Lập lịch job nếu có
- Theo dõi trạng thái job

### 7.7. Export, Logging & Operational Support Foundation

Mục tiêu:

- Tạo nền cho export dữ liệu và hỗ trợ vận hành kỹ thuật.

Phạm vi chính:

- Export file/report cơ bản
- Log integration/notification/job
- Theo dõi lỗi cơ bản
- Hỗ trợ truy vết khi có sự cố

## 8. Boundary theo hệ thống

### 8.1. Student App

Phần liên quan trực tiếp:

- In-app notification
- Truy cập file/học liệu
- Nhận email/SMS/Zalo liên quan đến học tập

### 8.2. Teacher Portal

Phần liên quan trực tiếp:

- In-app notification
- File/media liên quan đến bài tập và chấm bài
- Thông báo workflow giảng dạy

### 8.3. Manager / Academic Portal

Phần liên quan trực tiếp:

- Cấu hình notification nếu được cấp quyền
- Theo dõi export/log vận hành ở mức nghiệp vụ
- Truy cập dữ liệu đồng bộ cần thiết

### 8.4. Core System

Phần liên quan trực tiếp:

- Event trigger
- Notification service
- Integration adapter
- File/media service
- Background jobs
- Logging/export foundation

## 9. Các câu hỏi nghiệp vụ còn cần làm rõ

- Giai đoạn đầu cần kênh thông báo nào: in-app, email, SMS, Zalo?
- Notification có cần cá nhân hóa nội dung theo context không?
- Hệ thống ngoài nào chắc chắn phải tích hợp ở phase 1?
- File/media có loại nào đặc biệt như audio speaking, video, file lớn?
- Cần retry và monitoring đến mức nào cho notification/integration jobs?
- Export cần ở mức nào: CSV/Excel cơ bản hay reporting file phức tạp?
- Có yêu cầu SLA hoặc audit cho integration không?

## 10. Kết luận ở bước hiện tại

Đã chốt được khung scope nghiệp vụ cấp cao cho `Notification / Integration / Shared Platform`.

Kết luận chính:

- Đây là vertical hạ tầng dùng chung, rất dễ bị bỏ sót effort nếu chỉ nhìn nghiệp vụ.
- Cần tách rõ `notification`, `integration`, `file/media`, `background jobs`, `operational support`.
- Vertical này sẽ có effort backend và hạ tầng lớn hơn phần UI.
- Có thể tiếp tục bóc thành module con/epic theo cùng phương pháp đã dùng ở các vertical trước.

Tài liệu liên quan:

- [Tracking and next steps](../../00_tracking-and-next-steps.md)
- [Assignment & Assessment initial estimate](../assignment-assessment/09_initial-estimate.md)
- [User / Role / Permission initial estimate](../user-role-permission/21_initial-estimate.md)
