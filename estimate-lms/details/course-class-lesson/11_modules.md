# 11. Course / Class / Lesson Structure Modules

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Course / Class / Lesson Structure` từ mức scope nghiệp vụ sang mức `module con / epic` để phục vụ estimate.

Đây là lớp trung gian giữa:

- Scope nghiệp vụ tổng quan
- Breakdown theo Design / Frontend / Backend / Testing

## 2. Nguyên tắc bóc module

Module được chia theo các tiêu chí:

- Có ý nghĩa nghiệp vụ rõ ràng
- Có thể map sang Student App, Teacher Portal, Manager Portal, Core System
- Có thể estimate tương đối độc lập
- Tạo được dependency logic với Assignment, Progress, Permission và Reporting

## 3. Cấu trúc module tổng thể

Khối `Course / Class / Lesson Structure` nên được chia thành 8 module con:

1. Program & Course Catalog Management
2. Course Syllabus & Lesson Structure
3. Learning Material Mapping
4. Class Lifecycle Management
5. Enrollment Management
6. Teacher Assignment Management
7. Lesson Visibility & Access Control
8. Class Structure Monitoring Foundation

## 4. Chi tiết từng module

### Module 1. Program & Course Catalog Management

Mục tiêu:

- Quản lý cây cấu trúc chương trình và danh mục khóa học.

Phạm vi chính:

- Tạo/chỉnh sửa program
- Tạo/chỉnh sửa course
- Quản lý level/track
- Quản lý metadata của course
- Quản lý trạng thái active/inactive

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System

### Module 2. Course Syllabus & Lesson Structure

Mục tiêu:

- Tổ chức course thành unit/lesson/topic có thứ tự và logic học tập rõ ràng.

Phạm vi chính:

- Tạo unit/lesson/topic
- Sắp xếp lesson order
- Quản lý mục tiêu bài học
- Quản lý cấu trúc syllabus
- Gắn lesson với course

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System

### Module 3. Learning Material Mapping

Mục tiêu:

- Gắn học liệu vào đúng lesson hoặc đúng course.

Phạm vi chính:

- Gắn video/audio/PDF/link vào lesson
- Gắn tài liệu bổ trợ
- Tổ chức học liệu theo lesson
- Quản lý trạng thái hiển thị học liệu

Thuộc hệ thống nào:

- Manager / Academic Portal
- Teacher Portal
- Core System

### Module 4. Class Lifecycle Management

Mục tiêu:

- Quản lý toàn bộ vòng đời của lớp học thực tế.

Phạm vi chính:

- Tạo class từ course
- Thiết lập tên lớp, mã lớp
- Thiết lập trạng thái lớp
- Thiết lập ngày khai giảng/kết thúc
- Theo dõi vòng đời upcoming / ongoing / completed / cancelled

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System

### Module 5. Enrollment Management

Mục tiêu:

- Ghi danh và quản lý trạng thái học viên trong lớp.

Phạm vi chính:

- Thêm học viên vào lớp
- Rút học viên khỏi lớp
- Chuyển lớp nếu có
- Theo dõi trạng thái enrollment
- Theo dõi sĩ số lớp

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System

### Module 6. Teacher Assignment Management

Mục tiêu:

- Gán giáo viên vào đúng lớp với đúng vai trò.

Phạm vi chính:

- Gán giáo viên chính
- Gán giáo viên phụ hoặc trợ giảng nếu có
- Thay đổi giáo viên phụ trách
- Theo dõi trạng thái phân công giáo viên

Thuộc hệ thống nào:

- Manager / Academic Portal
- Teacher Portal
- Core System

### Module 7. Lesson Visibility & Access Control

Mục tiêu:

- Kiểm soát việc ai nhìn thấy nội dung nào, vào thời điểm nào.

Phạm vi chính:

- Hiển thị lesson theo class
- Rule mở/đóng lesson
- Rule truy cập học liệu
- Rule hiển thị nội dung theo enrollment/status
- Visibility cho học viên và giáo viên

Thuộc hệ thống nào:

- Student App
- Teacher Portal
- Core System

### Module 8. Class Structure Monitoring Foundation

Mục tiêu:

- Tạo dữ liệu nền để các module progress, reporting và operations sử dụng.

Phạm vi chính:

- Dữ liệu số lượng class
- Dữ liệu sĩ số
- Dữ liệu lesson completion marker
- Dữ liệu trạng thái enrollment
- Dữ liệu trạng thái class/course/program

Thuộc hệ thống nào:

- Manager / Academic Portal
- Core System
- Reporting layer

## 5. Mapping theo vai trò sản phẩm

### Student App

Các module liên quan trực tiếp:

- Module 7. Lesson Visibility & Access Control

### Teacher Portal

Các module liên quan trực tiếp:

- Module 3. Learning Material Mapping
- Module 6. Teacher Assignment Management
- Module 7. Lesson Visibility & Access Control

### Manager / Academic Portal

Các module liên quan trực tiếp:

- Module 1. Program & Course Catalog Management
- Module 2. Course Syllabus & Lesson Structure
- Module 3. Learning Material Mapping
- Module 4. Class Lifecycle Management
- Module 5. Enrollment Management
- Module 6. Teacher Assignment Management
- Module 8. Class Structure Monitoring Foundation

### Core System / Shared Services

Các module liên quan trực tiếp:

- Module 1 đến Module 8

## 6. Phụ thuộc quan trọng giữa các module

- Module 1 là nền cho Module 2 và Module 4.
- Module 2 là nền cho Module 3 và Module 7.
- Module 4 là nền cho Module 5 và Module 6.
- Module 5 và Module 6 là điều kiện để Module 7 hoạt động đúng theo context lớp.
- Module 8 phụ thuộc dữ liệu sinh ra từ toàn bộ các module trước.

## 7. Độ phức tạp tương đối sơ bộ

| Module | Độ phức tạp sơ bộ | Ghi chú |
|---|---|---|
| Program & Course Catalog Management | M | Khá chuẩn nhưng cần taxonomy rõ |
| Course Syllabus & Lesson Structure | M/L | Phụ thuộc độ sâu syllabus và khả năng tái sử dụng |
| Learning Material Mapping | M | Phụ thuộc loại học liệu và rule hiển thị |
| Class Lifecycle Management | M | Nhiều trạng thái vận hành nhưng nghiệp vụ khá rõ |
| Enrollment Management | M/L | Tăng complexity nếu có chuyển lớp, bảo lưu, đổi lịch |
| Teacher Assignment Management | M | Phức tạp vừa phải |
| Lesson Visibility & Access Control | L | Chi phối Student App và permission logic |
| Class Structure Monitoring Foundation | M | Dữ liệu nền, ít UI nhưng quan trọng cho reporting |

## 8. Kết luận ở bước hiện tại

Đã bóc `Course / Class / Lesson Structure` thành 8 module con đủ rõ để sang bước breakdown theo discipline.

Kết luận chính:

- Đây là mức phân rã phù hợp để estimate.
- Có thể map rõ từng module sang Student App, Teacher Portal, Manager Portal và Core System.
- `Lesson Visibility & Access Control` là module cần chú ý sớm vì ảnh hưởng trực tiếp đến trải nghiệm học viên và permission.

Tài liệu liên quan:

- [Course / Class / Lesson scope](./10_scope.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
