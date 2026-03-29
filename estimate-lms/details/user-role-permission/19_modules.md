# 19. User / Role / Permission Modules

## 1. Mục tiêu tài liệu

Tài liệu này bóc `User / Role / Permission` từ mức scope nghiệp vụ sang mức `module con / epic` để phục vụ estimate.

Đây là lớp trung gian giữa:

- Scope nghiệp vụ tổng quan
- Breakdown theo Design / Frontend / Backend / Testing

## 2. Nguyên tắc bóc module

Module được chia theo các tiêu chí:

- Có ý nghĩa nghiệp vụ rõ ràng
- Tách được phần xác thực, phân quyền, context và quản trị
- Có thể map sang Student App, Teacher Portal, Manager Portal, Core System
- Có thể estimate tương đối độc lập

## 3. Cấu trúc module tổng thể

Khối `User / Role / Permission` nên được chia thành 8 module con:

1. User Account Lifecycle Management
2. Authentication & Session Management
3. Role Model Management
4. Permission Matrix Management
5. Access Context Binding
6. Runtime Authorization Engine
7. Admin Access & Security Governance
8. Audit Log & Access Traceability

## 4. Chi tiết từng module

### Module 1. User Account Lifecycle Management

Mục tiêu:

- Quản lý vòng đời tài khoản người dùng trong hệ thống.

Phạm vi chính:

- Tạo user
- Cập nhật user
- Kích hoạt/khóa tài khoản
- Reset mật khẩu
- Quản lý trạng thái tài khoản

Thuộc hệ thống nào:

- Manager / Academic Portal
- Admin Portal
- Core System

### Module 2. Authentication & Session Management

Mục tiêu:

- Xác thực danh tính người dùng và quản lý phiên đăng nhập.

Phạm vi chính:

- Đăng nhập
- Đăng xuất
- Quên mật khẩu
- Đổi mật khẩu
- Session/token lifecycle
- Session expiration

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Manager Portal
- Core System

### Module 3. Role Model Management

Mục tiêu:

- Quản lý bộ role chuẩn của hệ thống.

Phạm vi chính:

- Tạo/chỉnh sửa role
- Gán role cho user
- Hỗ trợ nhiều role nếu có
- Quản lý role hierarchy nếu có

Thuộc hệ thống nào:

- Admin Portal
- Core System

### Module 4. Permission Matrix Management

Mục tiêu:

- Quản lý ma trận quyền thao tác theo role.

Phạm vi chính:

- Danh sách permission
- Mapping permission vào role
- Quản lý quyền theo module/chức năng/action
- Quản lý quyền dashboard/reporting/admin action

Thuộc hệ thống nào:

- Admin Portal
- Core System

### Module 5. Access Context Binding

Mục tiêu:

- Gắn user với đúng phạm vi dữ liệu được phép truy cập.

Phạm vi chính:

- Gắn học viên với class/enrollment
- Gắn giáo viên với class được phân công
- Gắn học vụ với phạm vi vận hành
- Gắn quản lý với phạm vi quản trị
- Quản lý context theo class/course/program/center nếu có

Thuộc hệ thống nào:

- Manager / Academic Portal
- Admin Portal
- Core System

### Module 6. Runtime Authorization Engine

Mục tiêu:

- Kiểm tra quyền truy cập và quyền thao tác theo runtime.

Phạm vi chính:

- Check permission theo request
- Check context theo dữ liệu
- Check quyền menu/action/button
- Check quyền API/resource access
- Áp dụng rule cho lesson, assignment, dashboard, reporting

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Manager Portal
- Core System

### Module 7. Admin Access & Security Governance

Mục tiêu:

- Tạo lớp quản trị cho các tác vụ nhạy cảm và bảo mật hệ thống.

Phạm vi chính:

- Quản trị user/role/permission ở admin UI
- Kiểm soát tác vụ nhạy cảm
- Bảo vệ các vùng quản trị
- Rule nền cho security governance

Thuộc hệ thống nào:

- Admin Portal
- Core System

### Module 8. Audit Log & Access Traceability

Mục tiêu:

- Ghi nhận và truy vết hành động truy cập/quản trị quan trọng.

Phạm vi chính:

- Ghi log hành động nhạy cảm
- Ghi log thay đổi quyền/quy tắc
- Ghi log truy cập quan trọng nếu cần
- Tra cứu audit log

Thuộc hệ thống nào:

- Admin Portal
- Core System

## 5. Mapping theo vai trò sản phẩm

### Student App

Các module liên quan trực tiếp:

- Module 2. Authentication & Session Management
- Module 6. Runtime Authorization Engine

### Teacher Portal

Các module liên quan trực tiếp:

- Module 2. Authentication & Session Management
- Module 6. Runtime Authorization Engine

### Manager / Academic Portal

Các module liên quan trực tiếp:

- Module 1. User Account Lifecycle Management
- Module 2. Authentication & Session Management
- Module 5. Access Context Binding
- Module 6. Runtime Authorization Engine

### Admin Portal / Core System

Các module liên quan trực tiếp:

- Module 1 đến Module 8

## 6. Phụ thuộc quan trọng giữa các module

- Module 1 là nền cho Module 3 và Module 5.
- Module 3 và Module 4 là nền cho Module 6.
- Module 5 là nền cho Module 6.
- Module 6 là tầng áp dụng runtime cho toàn hệ thống.
- Module 7 và Module 8 phụ thuộc vào các module quản trị trước đó.

## 7. Độ phức tạp tương đối sơ bộ

| Module | Độ phức tạp sơ bộ | Ghi chú |
|---|---|---|
| User Account Lifecycle Management | M | CRUD khá chuẩn nhưng nhiều trạng thái |
| Authentication & Session Management | M | Chuẩn nhưng liên quan bảo mật và nhiều client |
| Role Model Management | M | Không quá nặng nếu role model chuẩn |
| Permission Matrix Management | M/L | Tăng complexity nếu granular permission sâu |
| Access Context Binding | L | Gắn chặt với class/course/program và org scope |
| Runtime Authorization Engine | L | Cắt ngang toàn hệ thống, tác động lớn |
| Admin Access & Security Governance | M/L | Tăng nếu cần nhiều rule quản trị nhạy cảm |
| Audit Log & Access Traceability | M | Quan trọng cho governance và kiểm tra |

## 8. Kết luận ở bước hiện tại

Đã bóc `User / Role / Permission` thành 8 module con đủ rõ để sang bước breakdown theo discipline.

Kết luận chính:

- `Access Context Binding` và `Runtime Authorization Engine` là hai module quan trọng nhất của vertical này.
- Cần tách rõ `authentication` với `authorization` để estimate đúng.
- `Permission Matrix Management` và `Audit Log` là phần thường bị xem nhẹ nhưng ảnh hưởng lớn đến governance và testing.

Tài liệu liên quan:

- [User / Role / Permission scope](./18_scope.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
