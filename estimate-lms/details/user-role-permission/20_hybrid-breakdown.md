# 20. User / Role / Permission Hybrid Breakdown

## 1. Mục tiêu tài liệu

Tài liệu này bóc `User / Role / Permission` theo mô hình hybrid:

- Theo chiều dọc: module nghiệp vụ
- Theo chiều ngang: Design / Frontend / Backend / Testing

Mục tiêu của bước này:

- Tạo khung breakdown đủ chi tiết để chuẩn bị estimate effort
- Tách rõ effort của phần authentication, authorization, access context và governance
- Tránh bỏ sót testing cross-role và rule-based access

## 2. Cách đọc tài liệu

Mỗi module sẽ được bóc theo 4 nhóm:

- Design
- Frontend
- Backend
- Testing

Ở bước này, các đầu việc mới dừng ở `task group`, chưa đi đến mức estimate từng dòng nhỏ nhất.

## 3. Breakdown theo module

### Module 1. User Account Lifecycle Management

#### Design

- Thiết kế flow quản lý user account
- Thiết kế trạng thái tài khoản
- Thiết kế form tạo/cập nhật user

#### Frontend

- Xây màn danh sách user
- Xây màn tạo/sửa user
- Xây action khóa/mở khóa/reset mật khẩu
- Xây filter/search cơ bản

#### Backend

- Thiết kế user model
- Xây API create/update/get/list user
- Xử lý trạng thái tài khoản
- Xử lý reset password flow
- Xử lý association với role/context nếu cần

#### Testing

- Test CRUD user
- Test trạng thái tài khoản
- Test reset mật khẩu
- Test permission truy cập user management

### Module 2. Authentication & Session Management

#### Design

- Thiết kế flow login/logout
- Thiết kế flow quên mật khẩu/đổi mật khẩu
- Thiết kế lỗi xác thực và trạng thái session

#### Frontend

- Xây màn login
- Xây flow quên mật khẩu/đổi mật khẩu
- Xây xử lý session expired
- Xây redirect theo role/context sau login

#### Backend

- Xây authentication service
- Xây login/logout API
- Xây password reset/change API
- Xử lý token/session lifecycle
- Xử lý expiration và session invalidation

#### Testing

- Test login/logout
- Test forgot/change password
- Test session expiration
- Test redirect/access sau đăng nhập

### Module 3. Role Model Management

#### Design

- Thiết kế flow quản lý role
- Thiết kế form gán role cho user
- Thiết kế hiển thị role hierarchy nếu có

#### Frontend

- Xây màn danh sách role
- Xây tạo/sửa role
- Xây gán role cho user
- Xây hiển thị role assignment

#### Backend

- Thiết kế role model
- Xây API CRUD role
- Xây API assign role cho user
- Xử lý multi-role/hierarchy nếu có

#### Testing

- Test CRUD role
- Test assign role
- Test multi-role/hierarchy nếu có
- Test permission của role admin

### Module 4. Permission Matrix Management

#### Design

- Thiết kế ma trận quyền theo module/action
- Thiết kế flow gán permission cho role
- Thiết kế UI hiển thị quyền theo nhóm

#### Frontend

- Xây màn permission matrix
- Xây UI gán/bỏ permission
- Xây hiển thị quyền theo nhóm chức năng
- Xây action lưu/cập nhật permission

#### Backend

- Thiết kế permission model
- Xây API get/update permission matrix
- Xử lý mapping role-permission
- Xử lý validate permission consistency

#### Testing

- Test gán/bỏ permission
- Test mapping role-permission
- Test consistency khi cập nhật matrix
- Test hiệu lực permission sau khi thay đổi

### Module 5. Access Context Binding

#### Design

- Thiết kế flow gắn user vào context
- Thiết kế hiển thị context theo class/course/program/center
- Thiết kế UX chỉnh sửa context binding

#### Frontend

- Xây UI bind học viên vào enrollment context
- Xây UI bind giáo viên vào class context
- Xây UI bind học vụ/quản lý vào operational scope
- Xây hiển thị context mapping

#### Backend

- Thiết kế access context model
- Xây API bind/unbind context
- Xử lý context resolution theo user
- Xử lý association với enrollment/class/course/program/center
- Xử lý cập nhật context khi dữ liệu nền thay đổi

#### Testing

- Test bind/unbind context
- Test context resolution đúng theo user
- Test ảnh hưởng của context lên visibility
- Test edge case khi enrollment/class assignment thay đổi

### Module 6. Runtime Authorization Engine

#### Design

- Thiết kế rule authorization theo role + permission + context
- Thiết kế cách phản hồi khi bị từ chối truy cập
- Thiết kế rule hiển thị menu/action/button

#### Frontend

- Xây logic ẩn/hiện menu theo quyền
- Xây logic ẩn/hiện action/button theo quyền
- Xây xử lý forbidden/unauthorized state
- Tích hợp guard theo route/view

#### Backend

- Xây authorization middleware/engine
- Xử lý permission check cho API/resource
- Xử lý context-aware authorization
- Xử lý rule dùng chung cho lesson, assignment, dashboard, reporting
- Chuẩn hóa response unauthorized/forbidden

#### Testing

- Test authorization theo từng role
- Test authorization theo context
- Test hidden action/menu theo role
- Test forbidden/unauthorized case trên UI và API

### Module 7. Admin Access & Security Governance

#### Design

- Thiết kế admin governance flow
- Thiết kế các vùng chức năng nhạy cảm
- Thiết kế cảnh báo hoặc xác nhận cho thao tác quản trị

#### Frontend

- Xây admin governance UI
- Xây confirm flow cho tác vụ nhạy cảm
- Xây hiển thị vùng restricted admin action

#### Backend

- Xử lý admin-only access rule
- Xử lý bảo vệ các action nhạy cảm
- Xử lý governance rule nền
- Tích hợp security guard cho admin endpoint

#### Testing

- Test admin-only action
- Test confirm/restricted flow
- Test protection cho action nhạy cảm
- Test cross-role leakage ở admin area

### Module 8. Audit Log & Access Traceability

#### Design

- Thiết kế danh mục hành động cần log
- Thiết kế màn xem audit log
- Thiết kế filter tra cứu audit

#### Frontend

- Xây màn danh sách audit log
- Xây filter/search audit
- Xây view chi tiết log record nếu có

#### Backend

- Xây audit log model
- Xây cơ chế ghi log hành động quan trọng
- Xây API query audit log
- Xử lý search/filter theo actor/action/time/resource

#### Testing

- Test log được ghi đúng
- Test query/filter audit
- Test truy vết thay đổi permission/context
- Test permission xem audit log

## 4. Nhìn theo discipline tổng hợp

### Design

Design effort tập trung mạnh vào:

- Flow login và session
- Flow user/role/permission admin
- Access context mapping
- Cách biểu đạt trạng thái unauthorized/restricted

Điểm cần lưu ý:

- Design ở vertical này chủ yếu là flow và governance, không phải UI phức tạp.

### Frontend

Frontend effort tập trung mạnh vào:

- Auth flow
- User/role/permission admin screens
- Route guard
- Hidden action/menu logic
- Audit log UI

Điểm cần lưu ý:

- Frontend complexity nằm ở integration với runtime authorization nhiều hơn là số lượng màn hình.

### Backend

Backend effort tập trung mạnh vào:

- Authentication service
- Permission matrix
- Access context model
- Authorization engine
- Audit logging

Điểm cần lưu ý:

- Đây là vertical nền tảng, ảnh hưởng toàn hệ thống.
- Runtime authorization và context binding là hai khu vực backend nặng nhất.

### Testing

Testing effort tập trung mạnh vào:

- Cross-role validation
- Context-aware access validation
- Auth/session flow
- Admin security flow
- Audit correctness

Điểm cần lưu ý:

- Đây là vertical có nguy cơ regression chéo vai trò rất cao.

## 5. Những dependency lớn cần ghi nhớ

- User Account là nền cho Role và Context.
- Role + Permission Matrix + Context là nền cho Authorization Engine.
- Authorization Engine chi phối toàn bộ vertical trước đó.
- Admin Governance và Audit phụ thuộc vào các module quản trị nền.

## 6. Kết luận ở bước hiện tại

`User / Role / Permission` hiện đã được bóc đến mức đủ để gán effort sơ bộ.

Kết luận chính:

- Cấu trúc hybrid đã đủ rõ cho BA/PM estimate.
- `Access Context Binding`, `Runtime Authorization Engine` và `Audit Log` là các phần cần được estimate cẩn thận.
- Effort testing sẽ cao vì phải kiểm tra rule theo nhiều role và nhiều context dữ liệu.

Tài liệu liên quan:

- [User / Role / Permission modules](./19_modules.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
