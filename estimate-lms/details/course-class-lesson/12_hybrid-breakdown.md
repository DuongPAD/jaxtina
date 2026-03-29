# 12. Course / Class / Lesson Structure Hybrid Breakdown

## 1. Mục tiêu tài liệu

Tài liệu này bóc `Course / Class / Lesson Structure` theo mô hình hybrid:

- Theo chiều dọc: module nghiệp vụ
- Theo chiều ngang: Design / Frontend / Backend / Testing

Mục tiêu của bước này:

- Tạo khung breakdown đủ chi tiết để chuẩn bị estimate effort
- Làm rõ dependency giữa các discipline
- Tránh bỏ sót effort ẩn của các phần nền tảng dữ liệu và permission

## 2. Cách đọc tài liệu

Mỗi module sẽ được bóc theo 4 nhóm:

- Design
- Frontend
- Backend
- Testing

Ở bước này, các đầu việc mới dừng ở `task group`, chưa đi đến mức estimate từng dòng nhỏ nhất.

## 3. Breakdown theo module

### Module 1. Program & Course Catalog Management

#### Design

- Thiết kế flow tạo/chỉnh sửa program
- Thiết kế flow tạo/chỉnh sửa course
- Thiết kế cấu trúc metadata của program/course
- Thiết kế trạng thái active/inactive

#### Frontend

- Xây màn danh sách program/course
- Xây màn tạo/sửa program
- Xây màn tạo/sửa course
- Xây filter/search cơ bản
- Xây form metadata và trạng thái

#### Backend

- Thiết kế data model cho program/course
- Xây API create/update/get/list
- Xử lý taxonomy, level, track
- Xử lý trạng thái active/inactive
- Xử lý association giữa program và course

#### Testing

- Test CRUD program/course
- Test metadata và trạng thái
- Test search/filter cơ bản
- Test permission cho các vai trò vận hành

### Module 2. Course Syllabus & Lesson Structure

#### Design

- Thiết kế flow xây syllabus
- Thiết kế cấu trúc lesson/unit/topic
- Thiết kế UX sắp xếp thứ tự bài học
- Thiết kế trạng thái lesson nếu có

#### Frontend

- Xây UI tạo/sửa unit/lesson/topic
- Xây UI sắp xếp thứ tự lesson
- Xây màn xem cấu trúc syllabus
- Xây form quản lý mục tiêu bài học

#### Backend

- Thiết kế model syllabus/lesson structure
- Xây API create/update/reorder/list lesson
- Xử lý association giữa course và lesson
- Xử lý logic thứ tự lesson
- Xử lý metadata bài học

#### Testing

- Test flow tạo/sửa/reorder lesson
- Test association giữa lesson và course
- Test cấu trúc syllabus hiển thị đúng
- Test permission và edge case reorder

### Module 3. Learning Material Mapping

#### Design

- Thiết kế flow gắn học liệu vào lesson
- Thiết kế cách hiển thị nhiều loại học liệu
- Thiết kế trạng thái hiển thị học liệu

#### Frontend

- Xây UI gắn học liệu vào lesson/course
- Xây UI quản lý danh sách học liệu
- Xây upload/link attachment nếu có
- Xây trạng thái visible/hidden

#### Backend

- Thiết kế model mapping học liệu
- Xây API create/update/delete/list material mapping
- Xử lý association giữa material và lesson
- Xử lý trạng thái hiển thị
- Xử lý metadata file/link

#### Testing

- Test flow gắn học liệu
- Test nhiều loại học liệu
- Test trạng thái hiển thị
- Test permission theo vai trò

### Module 4. Class Lifecycle Management

#### Design

- Thiết kế flow tạo class
- Thiết kế trạng thái lớp
- Thiết kế các field vận hành của class
- Thiết kế UX đổi trạng thái lớp

#### Frontend

- Xây màn danh sách class
- Xây màn tạo/sửa class
- Xây UI đổi trạng thái class
- Xây filter theo trạng thái, course, thời gian

#### Backend

- Thiết kế class model
- Xây API create/update/get/list class
- Xử lý trạng thái upcoming/ongoing/completed/cancelled
- Xử lý association giữa class và course
- Xử lý dữ liệu ngày khai giảng/kết thúc

#### Testing

- Test CRUD class
- Test chuyển trạng thái lớp
- Test filter và search
- Test association class-course

### Module 5. Enrollment Management

#### Design

- Thiết kế flow thêm/rút/chuyển học viên khỏi lớp
- Thiết kế hiển thị sĩ số và trạng thái enrollment
- Thiết kế xử lý trạng thái enrollment

#### Frontend

- Xây UI thêm học viên vào class
- Xây UI rút học viên/chuyển lớp
- Xây UI danh sách enrollment
- Xây hiển thị sĩ số và trạng thái học viên

#### Backend

- Thiết kế enrollment model
- Xây API enroll/unenroll/transfer
- Xử lý trạng thái enrollment
- Xử lý rule capacity/sĩ số nếu có
- Xử lý đồng bộ visibility và progress context

#### Testing

- Test thêm/rút/chuyển học viên
- Test trạng thái enrollment
- Test sĩ số lớp
- Test ảnh hưởng đến visibility và assignment context

### Module 6. Teacher Assignment Management

#### Design

- Thiết kế flow phân công giáo viên
- Thiết kế hiển thị vai trò giáo viên chính/phụ nếu có
- Thiết kế UX thay đổi giáo viên phụ trách

#### Frontend

- Xây UI phân công giáo viên vào class
- Xây UI đổi giáo viên
- Xây UI hiển thị danh sách giáo viên phụ trách

#### Backend

- Thiết kế teacher assignment model
- Xây API assign/reassign/remove teacher
- Xử lý role giáo viên
- Xử lý association teacher-class
- Xử lý visibility của teacher portal theo class assignment

#### Testing

- Test flow gán/đổi/xóa giáo viên
- Test vai trò giáo viên
- Test visibility ở teacher portal
- Test permission cập nhật phân công

### Module 7. Lesson Visibility & Access Control

#### Design

- Thiết kế rule hiển thị lesson cho học viên
- Thiết kế trạng thái open/locked/hidden
- Thiết kế cách thể hiện lesson chưa đến thời điểm mở
- Thiết kế rule truy cập theo enrollment/class

#### Frontend

- Xây UI hiển thị lesson theo trạng thái
- Xây trạng thái locked/open/completed
- Xây behavior ẩn/hiện học liệu và lesson
- Xây thông báo khi user không có quyền truy cập

#### Backend

- Thiết kế visibility rule model
- Xây API lesson access theo user context
- Xử lý logic open/locked/hidden
- Xử lý permission theo enrollment/class/status
- Xử lý gating rule nếu có

#### Testing

- Test lesson visibility theo user context
- Test open/locked/hidden logic
- Test permission giữa học viên/giáo viên/học vụ
- Test edge case khi enrollment hoặc class status thay đổi

### Module 8. Class Structure Monitoring Foundation

#### Design

- Thiết kế cách hiển thị dữ liệu nền cho vận hành
- Thiết kế bảng theo dõi class, sĩ số, enrollment status
- Thiết kế filter nền cho quản lý

#### Frontend

- Xây dashboard/bảng dữ liệu nền
- Xây filter theo program/course/class
- Xây hiển thị sĩ số, trạng thái class, trạng thái enrollment

#### Backend

- Xây reporting query cho class structure
- Tính metric nền theo class/course/program
- Xây API dashboard cơ bản
- Tối ưu truy vấn dữ liệu nền

#### Testing

- Test dashboard data accuracy
- Test filter và metric nền
- Test tính đúng của sĩ số và trạng thái class/enrollment

## 4. Nhìn theo discipline tổng hợp

### Design

Design effort tập trung mạnh vào:

- Cấu trúc program/course/lesson
- Luồng tạo và vận hành class
- Luồng enrollment và teacher assignment
- Trạng thái visibility của lesson

Điểm cần lưu ý:

- Đây là vertical có nhiều cấu trúc dữ liệu và trạng thái hơn là màn hình flashy.
- Cần làm rõ IA và taxonomy sớm để tránh sửa dây chuyền.

### Frontend

Frontend effort tập trung mạnh vào:

- Các màn CRUD vận hành
- Lesson tree / syllabus structure
- Enrollment và assignment UI
- Visibility state ở phía học viên

Điểm cần lưu ý:

- Nhiều màn CRUD nhưng logic tương đối rõ.
- Phần visibility và lesson structure cần component ổn định để tái sử dụng.

### Backend

Backend effort tập trung mạnh vào:

- Data model cho program/course/class/lesson/enrollment
- Association giữa các cấp dữ liệu
- Visibility rule
- Teacher assignment context
- Reporting foundation data

Điểm cần lưu ý:

- Đây là vertical mang tính nền tảng, ảnh hưởng đến hầu hết các vertical khác.
- Quyết định dữ liệu ở đây sẽ tác động trực tiếp đến assignment, progress, permission và reporting.

### Testing

Testing effort tập trung mạnh vào:

- CRUD flow
- State transition của class/enrollment
- Permission và visibility
- Data integrity giữa các entity

Điểm cần lưu ý:

- Dễ phát sinh regression chéo giữa enrollment, class status và lesson visibility.

## 5. Những dependency lớn cần ghi nhớ

- Program/Course là nền cho Syllabus.
- Syllabus là nền cho Learning Material và Lesson Visibility.
- Class là nền cho Enrollment và Teacher Assignment.
- Enrollment và Teacher Assignment là nền cho Access Control.
- Monitoring Foundation phụ thuộc vào toàn bộ dữ liệu trước đó.

## 6. Kết luận ở bước hiện tại

`Course / Class / Lesson Structure` hiện đã được bóc đến mức đủ để gán effort sơ bộ.

Kết luận chính:

- Cấu trúc hybrid đã đủ rõ cho BA/PM estimate.
- Có thể nhìn effort theo module hoặc theo discipline.
- `Lesson Visibility & Access Control` và `Enrollment Management` là hai khu vực cần lưu ý vì ảnh hưởng chéo nhiều vertical khác.

Tài liệu liên quan:

- [Course / Class / Lesson modules](./11_modules.md)
- [Tracking and next steps](../../00_tracking-and-next-steps.md)
