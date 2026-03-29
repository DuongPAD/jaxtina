# 18. User / Role / Permission Scope

## 1. Mục tiêu tài liệu

Tài liệu này bóc tách scope nghiệp vụ của khối `User / Role / Permission`.

Đây là khối nền kiểm soát truy cập của LMS, quyết định:

- ai được vào hệ thống,
- ai nhìn thấy dữ liệu nào,
- ai được thao tác gì,
- và dữ liệu nào được phép đi qua các boundary giữa học viên, giáo viên, học vụ, quản lý, admin.

## 2. Vì sao khối này cần làm sau ba vertical đầu tiên

Ba vertical trước đã làm rõ:

- assignment và grading chạy như thế nào,
- course/class/lesson được tổ chức ra sao,
- progress/dashboard sử dụng dữ liệu gì.

`User / Role / Permission` là lớp siết lại toàn bộ các rule đó thành cơ chế kiểm soát truy cập nhất quán.

Nếu không bóc rõ khối này:

- estimate backend dễ thiếu effort,
- visibility logic dễ mâu thuẫn,
- testing dễ phát sinh rất nhiều regression chéo vai trò.

## 3. Mục tiêu nghiệp vụ của khối này

Khối này cần giải được các bài toán sau:

- Quản lý user account của nhiều nhóm người dùng
- Gắn user vào đúng role
- Gắn user vào đúng context dữ liệu như class, course, program, center nếu có
- Kiểm soát quyền xem, quyền sửa, quyền chấm, quyền quản trị
- Bảo đảm dữ liệu hiển thị đúng theo role và context
- Tạo nền cho audit, security và governance

## 4. Các khái niệm cốt lõi cần phân biệt

### 4.1. User

Là thực thể tài khoản đăng nhập vào hệ thống.

User có thể là:

- học viên
- giáo viên
- học vụ
- quản lý
- admin

### 4.2. Role

Là vai trò logic mô tả nhóm quyền chung của user.

Ví dụ:

- Student
- Teacher
- Academic Operations
- Manager
- Admin

### 4.3. Permission

Là quyền thao tác cụ thể trên một tài nguyên hoặc chức năng.

Ví dụ:

- xem lesson
- tạo assignment
- chấm bài
- xem dashboard quản lý
- gán giáo viên vào lớp

### 4.4. Access Context

Là ngữ cảnh dữ liệu mà user được phép truy cập.

Ví dụ:

- học viên chỉ thấy class mình ghi danh
- giáo viên chỉ thấy lớp mình được phân công
- học vụ thấy các lớp thuộc phạm vi phụ trách
- quản lý thấy dữ liệu toàn trung tâm hoặc toàn chương trình

### 4.5. Authorization

Là cơ chế kiểm tra xem một user có được phép thực hiện hành động nào đó trong một context cụ thể hay không.

Đây là điểm phân biệt rất quan trọng:

- `Role` không đủ để quyết định toàn bộ truy cập
- phải kết hợp `Role + Access Context + Permission Rule`

## 5. Actor chính

### 5.1. Học viên

Các nhu cầu chính:

- Đăng nhập và truy cập đúng dữ liệu cá nhân
- Chỉ thấy course/class/assignment/result của mình
- Không truy cập được dữ liệu người khác

### 5.2. Giáo viên

Các nhu cầu chính:

- Đăng nhập và thấy đúng các class mình phụ trách
- Được giao bài, chấm bài, xem progress đúng phạm vi
- Không truy cập được class ngoài phạm vi được phân công

### 5.3. Học vụ / Academic Operations

Các nhu cầu chính:

- Quản lý class, enrollment, teacher assignment trong phạm vi được giao
- Xem dashboard vận hành và dữ liệu học tập ở phạm vi quản lý

### 5.4. Quản lý / Manager

Các nhu cầu chính:

- Xem dashboard/KPI ở phạm vi rộng hơn
- Có quyền quản trị vận hành ở mức chương trình, trung tâm hoặc toàn hệ thống tùy mô hình

### 5.5. Admin

Các nhu cầu chính:

- Quản lý user, role, permission
- Cấu hình access rule
- Quản trị hệ thống và audit

## 6. Lifecycle nghiệp vụ cấp cao

Một lifecycle điển hình của khối này gồm:

1. Tạo hoặc đồng bộ user account
2. Gán role cho user
3. Gán access context cho user
4. User đăng nhập
5. Hệ thống xác thực danh tính
6. Hệ thống xác định role + context + permission
7. Hệ thống hiển thị menu, dữ liệu và action tương ứng
8. Hệ thống ghi log các hành vi quan trọng nếu cần

## 7. Scope nghiệp vụ chính

Khối `User / Role / Permission` nên được hiểu là gồm 6 mảng chính.

### 7.1. User Account Management

Mục tiêu:

- Quản lý tài khoản người dùng trong hệ thống.

Phạm vi chính:

- Tạo user
- Cập nhật user
- Khóa/mở khóa user
- Reset mật khẩu
- Quản lý trạng thái tài khoản

### 7.2. Role Management

Mục tiêu:

- Quản lý các vai trò nghiệp vụ trong hệ thống.

Phạm vi chính:

- Định nghĩa role
- Gán role cho user
- Hỗ trợ một hoặc nhiều role nếu cần
- Quản lý role hierarchy nếu có

### 7.3. Permission Rule Management

Mục tiêu:

- Quản lý quyền thao tác theo vai trò và chức năng.

Phạm vi chính:

- Xem danh sách permission
- Gán permission cho role
- Quản lý quyền xem/tạo/sửa/xóa/publish/chấm
- Quản lý quyền dashboard/reporting

### 7.4. Access Context Management

Mục tiêu:

- Quản lý phạm vi dữ liệu mà user được phép truy cập.

Phạm vi chính:

- Gắn học viên với enrollment context
- Gắn giáo viên với class context
- Gắn học vụ với operational scope
- Gắn quản lý với managerial scope
- Quản lý context theo class/course/program/center nếu có

### 7.5. Authentication & Session Control

Mục tiêu:

- Xử lý xác thực và phiên đăng nhập của user.

Phạm vi chính:

- Đăng nhập/đăng xuất
- Quên mật khẩu/đổi mật khẩu
- Session handling
- Token/session expiration
- SSO nếu có ở phase sau

### 7.6. Authorization, Audit & Security Foundation

Mục tiêu:

- Kiểm soát truy cập runtime và ghi nhận hành vi quan trọng.

Phạm vi chính:

- Check permission theo request
- Check access context theo dữ liệu
- Ẩn/hiện menu và action theo quyền
- Audit log cho hành động nhạy cảm
- Security foundation cho các phần quản trị

## 8. Boundary theo hệ thống

### 8.1. Student App

Phần liên quan trực tiếp:

- Authentication
- Truy cập dữ liệu cá nhân
- Visibility của lesson, assignment, progress, result

### 8.2. Teacher Portal

Phần liên quan trực tiếp:

- Authentication
- Truy cập class được phân công
- Quyền giao bài, chấm bài, xem dashboard lớp

### 8.3. Manager / Academic Portal

Phần liên quan trực tiếp:

- User/role admin UI
- Phạm vi truy cập theo chức năng vận hành và quản lý
- Quyền xem dashboard/reporting

### 8.4. Core System

Phần liên quan trực tiếp:

- User model
- Role model
- Permission model
- Access context model
- Authentication service
- Authorization middleware/rule engine
- Audit log

## 9. Các câu hỏi nghiệp vụ còn cần làm rõ

- Có cần một user mang nhiều role cùng lúc không?
- Có cần phân quyền theo từng trung tâm/cơ sở không?
- Học vụ và quản lý có khác nhau ở mức permission hay chỉ khác access context?
- Có cần custom role cho từng đối tác hoặc từng đơn vị không?
- Có cần SSO với hệ thống ngoài không?
- Audit log cần sâu đến mức nào?
- Có cần approval workflow cho các thao tác nhạy cảm không?

## 10. Kết luận ở bước hiện tại

Đã chốt được khung scope nghiệp vụ cấp cao cho `User / Role / Permission`.

Kết luận chính:

- Đây là vertical cắt ngang toàn hệ thống, không phải chỉ là module admin đơn lẻ.
- Cần phân biệt rõ `role`, `permission`, `access context`, `authorization`.
- Backend và testing của vertical này sẽ quan trọng hơn cảm nhận ban đầu.
- Có thể tiếp tục bóc thành module con/epic theo cùng phương pháp đã dùng ở các vertical trước.

Tài liệu liên quan:

- [Tracking and next steps](../../00_tracking-and-next-steps.md)
- [Course / Class / Lesson initial estimate](../course-class-lesson/13_initial-estimate.md)
- [Learning Progress & Dashboard initial estimate](../learning-progress-dashboard/17_initial-estimate.md)
