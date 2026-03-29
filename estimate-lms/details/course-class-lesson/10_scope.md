# 10. Course / Class / Lesson Structure Scope

## 1. Mục tiêu tài liệu

Tài liệu này bóc tách scope nghiệp vụ của khối `Course / Class / Lesson Structure`.

Đây là khối nền tảng của LMS vì nó quyết định:

- Cách tổ chức chương trình học
- Cách học viên được gắn vào lớp và nhìn thấy nội dung
- Cách giáo viên vận hành theo lớp học thực tế
- Cách assignment, progress, reporting bám vào cấu trúc học tập

## 2. Vì sao khối này cần làm ngay sau Assignment & Assessment

`Assignment & Assessment` là core value, nhưng chỉ chạy đúng khi cấu trúc học tập được định nghĩa rõ.

Khối `Course / Class / Lesson Structure` là phần tạo ra:

- khung chương trình,
- đơn vị lớp học,
- mối quan hệ giữa học viên, giáo viên, lịch học, bài học, học liệu,
- và boundary giữa nội dung chuẩn hóa với lớp học thực tế.

Nếu phần này không rõ, estimate cho progress, dashboard, permission và integration sẽ thiếu chính xác.

## 3. Mục tiêu nghiệp vụ của khối này

Khối này cần giải được các bài toán sau:

- Xây dựng chương trình học theo khóa hoặc theo lộ trình
- Quản lý lớp học thực tế đang vận hành
- Gắn học viên và giáo viên vào lớp
- Tổ chức bài học, học liệu và kế hoạch học theo buổi
- Cho học viên nhìn đúng nội dung cần học
- Cho giáo viên và học vụ vận hành đúng theo cấu trúc lớp

## 4. Các khái niệm cốt lõi cần phân biệt

Đây là phần rất quan trọng để estimate và thiết kế hệ thống đúng.

### 4.1. Program

Là cấp chương trình tổng thể, ví dụ:

- IELTS
- TOEIC
- Tiếng Anh Giao tiếp

Ở cấp này thường chứa:

- mục tiêu đào tạo,
- level,
- lộ trình học tập,
- cấu trúc tổng quan.

### 4.2. Course

Là một khóa học hoặc gói học cụ thể trong một chương trình.

Ví dụ:

- IELTS Foundation
- TOEIC 650+
- Giao tiếp cho người đi làm

Ở cấp này thường chứa:

- giáo trình,
- danh sách lesson/unit,
- học liệu,
- rule áp dụng bài tập/đánh giá.

### 4.3. Class

Là lớp học thực tế đang vận hành, gắn với:

- giáo viên,
- học viên,
- lịch học,
- trạng thái khai giảng,
- tiến độ thực tế của lớp.

Một course có thể có nhiều class.

### 4.4. Lesson / Unit

Là đơn vị bài học nhỏ trong course.

Có thể được tổ chức theo:

- unit,
- lesson,
- topic,
- buổi học.

Đây là nơi gắn:

- học liệu,
- bài tập,
- activity,
- trạng thái hoàn thành.

### 4.5. Enrollment

Là quan hệ ghi nhận ai đang học lớp nào, khóa nào, trạng thái học như thế nào.

Đây là điểm rất quan trọng vì ảnh hưởng đến:

- quyền truy cập nội dung,
- assignment visibility,
- progress tracking,
- reporting.

## 5. Actor chính

### 5.1. Học viên

Các hành động chính:

- Xem khóa học/lớp học mình đang tham gia
- Xem lộ trình bài học
- Truy cập lesson và học liệu
- Xem nội dung theo đúng class được gán

### 5.2. Giáo viên

Các hành động chính:

- Xem lớp mình phụ trách
- Xem danh sách học viên
- Xem lesson plan hoặc nội dung cần dạy
- Gắn assignment vào đúng lesson/class nếu nghiệp vụ yêu cầu

### 5.3. Học vụ / Academic Operations

Các hành động chính:

- Tạo và quản lý class
- Xếp giáo viên
- Gắn học viên vào lớp
- Theo dõi trạng thái lớp
- Quản lý lịch học hoặc học kỳ/đợt học nếu có

### 5.4. Quản lý / Manager

Các hành động chính:

- Theo dõi số lượng lớp
- Theo dõi sĩ số
- Theo dõi tình trạng khai giảng/đang học/kết thúc
- Theo dõi mức độ sử dụng nội dung và tiến độ đào tạo

### 5.5. Admin

Các hành động chính:

- Cấu hình cấu trúc chương trình học
- Quản lý taxonomy và rule hệ thống
- Kiểm soát quyền truy cập theo vai trò

## 6. Lifecycle nghiệp vụ cấp cao

Một lifecycle điển hình của khối này gồm:

1. Tạo chương trình đào tạo
2. Tạo course thuộc chương trình
3. Xây lesson structure và học liệu
4. Tạo class thực tế từ course
5. Gán giáo viên cho class
6. Ghi danh học viên vào class
7. Publish nội dung để học viên truy cập
8. Theo dõi tiến độ lớp và lesson completion
9. Kết thúc class hoặc chuyển trạng thái lớp

## 7. Scope nghiệp vụ chính

Khối `Course / Class / Lesson Structure` nên được hiểu là gồm 6 mảng chính.

### 7.1. Program & Course Structure

Mục tiêu:

- Quản lý cây cấu trúc chương trình và khóa học.

Phạm vi chính:

- Tạo/chỉnh sửa program
- Tạo/chỉnh sửa course
- Gán course vào program
- Phân loại level hoặc track học tập
- Quản lý trạng thái active/inactive

### 7.2. Lesson / Unit Structure

Mục tiêu:

- Tổ chức nội dung học thành các đơn vị có thể học và vận hành.

Phạm vi chính:

- Tạo unit/lesson/topic
- Sắp xếp thứ tự bài học
- Gắn mục tiêu bài học
- Gắn học liệu
- Gắn assignment hoặc activity liên quan

### 7.3. Class Lifecycle Management

Mục tiêu:

- Quản lý lớp học thực tế từ lúc mở lớp đến lúc kết thúc.

Phạm vi chính:

- Tạo class từ course
- Thiết lập mã lớp, tên lớp, trạng thái lớp
- Thiết lập ngày khai giảng/kết thúc
- Quản lý trạng thái upcoming / ongoing / completed / cancelled

### 7.4. Enrollment & Teacher Assignment

Mục tiêu:

- Gắn đúng người vào đúng lớp với đúng vai trò.

Phạm vi chính:

- Ghi danh học viên
- Chuyển lớp nếu cần
- Rút học viên khỏi lớp nếu cần
- Gán giáo viên chính/phụ nếu có
- Theo dõi sĩ số và trạng thái enrollment

### 7.5. Lesson Delivery Visibility

Mục tiêu:

- Bảo đảm học viên và giáo viên nhìn thấy đúng lesson, đúng học liệu, đúng thời điểm.

Phạm vi chính:

- Quy định lesson nào đang mở
- Hiển thị nội dung theo class hoặc theo tiến độ
- Quản lý quyền truy cập học liệu
- Điều kiện mở lesson theo lịch hoặc theo completion rule nếu có

### 7.6. Class Monitoring Foundation

Mục tiêu:

- Tạo dữ liệu nền cho progress và reporting sau này.

Phạm vi chính:

- Trạng thái class
- Trạng thái enrollment
- Lesson completion marker
- Số lượng học viên theo class/course/program
- Dữ liệu nền cho dashboard quản lý

## 8. Boundary theo hệ thống

### 8.1. Student App

Phần liên quan trực tiếp:

- Xem danh sách course/class đã ghi danh
- Xem lesson structure
- Truy cập lesson và học liệu
- Xem nội dung theo đúng quyền truy cập

### 8.2. Teacher Portal

Phần liên quan trực tiếp:

- Xem class được phân công
- Xem lesson plan
- Xem danh sách học viên
- Theo dõi tiến độ lớp ở mức vận hành

### 8.3. Manager / Academic Portal

Phần liên quan trực tiếp:

- Tạo và quản lý class
- Ghi danh học viên
- Gán giáo viên
- Theo dõi trạng thái lớp
- Theo dõi dữ liệu nền cho báo cáo

### 8.4. Core System

Phần liên quan trực tiếp:

- Program model
- Course model
- Class model
- Lesson model
- Enrollment model
- Teacher assignment model
- Visibility rule
- Progress foundation data

## 9. Các câu hỏi nghiệp vụ còn cần làm rõ

- Program và course có phải hai cấp tách biệt hay Jaxtina muốn gom thành một?
- Một course có thể được dùng lại cho nhiều class đến mức nào?
- Lesson mở theo lịch cố định hay theo việc hoàn thành bài trước?
- Class có cần hỗ trợ chuyển học viên giữa các lớp không?
- Có cần hỗ trợ giáo viên phụ, trợ giảng, hoặc nhiều giáo viên trong một class không?
- Có cần versioning cho course/lesson không?
- Có cần template course để nhân bản nhanh nhiều lớp không?

## 10. Kết luận ở bước hiện tại

Đã chốt được khung scope nghiệp vụ cấp cao cho `Course / Class / Lesson Structure`.

Kết luận chính:

- Đây là khối nền tảng dữ liệu và vận hành của LMS.
- Cần phân biệt rõ `Program`, `Course`, `Class`, `Lesson`, `Enrollment`.
- Khối này ảnh hưởng trực tiếp đến assignment, progress, reporting và permission.
- Có thể tiếp tục bóc thành module con/epic theo cùng phương pháp đã dùng ở vertical trước.

Tài liệu liên quan:

- [Tracking and next steps](../../00_tracking-and-next-steps.md)
- [Assignment & Assessment scope](../assignment-assessment/06_scope.md)
