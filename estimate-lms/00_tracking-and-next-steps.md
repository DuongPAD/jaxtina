# 00. Tracking And Next Steps

## 1. Mục tiêu tài liệu

Tài liệu này dùng để theo dõi tiến độ bóc tách scope và estimate cho LMS.

Mỗi khi hoàn thành một bước, chỉ cần cập nhật:

- Trạng thái
- Kết luận chính
- Tài liệu liên quan
- Việc tiếp theo

Tài liệu này là điểm bắt đầu để BA, PM và team delivery cùng nhìn vào một chỗ.

## 2. Nguyên tắc theo dõi

- Mỗi bước chỉ nên có một kết luận rõ ràng.
- Nếu chưa đủ thông tin để estimate, đánh dấu là `Pending clarification`.
- Nếu đã chốt được cách bóc tách nhưng chưa gán effort, đánh dấu là `Structured`.
- Nếu đã bóc đến mức có thể gán man-day/man-month, đánh dấu là `Ready for estimation`.
- Nếu đã gán effort sơ bộ, đánh dấu là `Estimated`.

## 3. Trạng thái tổng thể hiện tại

| Hạng mục | Trạng thái | Ghi chú |
|---|---|---|
| Khung scope LMS tổng thể | Done | Đã xác định các khối lớn của LMS |
| Cách chia theo chiều dọc | Done | Dùng cho client-facing estimate |
| Cách chia theo chiều ngang | Done | Dùng cho delivery planning |
| Ma trận hybrid estimate | Done | Dùng cho estimate kết hợp |
| Nguyên tắc estimate | Done | Đã chốt nguyên tắc chung |
| Chọn module ưu tiên bóc sâu đầu tiên | Done | Chọn `Assignment & Assessment` |
| Bóc chi tiết Assignment & Assessment | Ready for estimation | Đã có scope nghiệp vụ và module con/epic |
| Gán effort sơ bộ cho Assignment & Assessment | Estimated | Đã có estimate sơ bộ theo module x discipline |
| Bóc chi tiết Course / Class / Lesson Structure | Estimated | Đã có scope, modules, hybrid breakdown và estimate sơ bộ |
| Bóc chi tiết Learning Progress & Dashboard | Estimated | Đã có scope, modules, hybrid breakdown và estimate sơ bộ |
| Bóc chi tiết User / Role / Permission | Estimated | Đã có scope, modules, hybrid breakdown và estimate sơ bộ |
| Bóc chi tiết Notification / Integration / Shared Platform | Estimated | Đã có scope, modules, hybrid breakdown và estimate sơ bộ |
| Tổng hợp estimate để pitch nội bộ | Done | Đã có summary tổng hợp effort, timeline tham chiếu và link chi tiết |

## 4. Quyết định đã chốt

### Decision 01. Duy trì cả hai chiều estimate

Kết luận:

- Vẫn giữ cả `vertical` và `horizontal`.
- Dùng `vertical` để trao đổi với client, báo giá, chia phase.
- Dùng `horizontal` để chia việc, theo dõi delivery và capacity.
- Dùng `hybrid matrix` để BA + PM + team cùng nhìn effort và deadline.

Tài liệu liên quan:

- [01. Tổng quan scope LMS](./01_scope-overview.md)
- [02. Bóc tách theo chiều dọc](./02_vertical-estimation.md)
- [03. Bóc tách theo chiều ngang](./03_horizontal-delivery-breakdown.md)
- [04. Ma trận estimate kết hợp](./04_hybrid-estimation-matrix.md)
- [Details index](./details/README.md)

### Decision 02. Chọn `Assignment & Assessment` là phần bóc sâu đầu tiên

Lý do:

- Đây là core value của LMS cho Jaxtina.
- Ảnh hưởng trực tiếp đến cả Student App và Teacher Portal.
- Quyết định lớn đến estimate của frontend, backend, testing và kiến trúc dữ liệu.
- Là phần có nhiều uncertainty nhất nên cần chốt sớm.

Phạm vi dự kiến sẽ bóc tiếp:

- Quiz / trắc nghiệm
- Writing submission
- Speaking submission
- File assignment / bài tập nộp file

### Decision 03. Chuẩn hóa cấu trúc tài liệu chi tiết

Kết luận:

- Các file chi tiết hoàn chỉnh sẽ không giữ mục `Bước tiếp theo`.
- Các file chi tiết hoàn chỉnh sẽ không giữ mục `Khuyến nghị`.
- Hướng xử lý tiếp theo sẽ được theo dõi tập trung ở file tracking này.
- Mục tiêu là giữ tài liệu chi tiết gọn, mạch lạc và ít lặp lại.

## 5. Danh sách bước tiếp theo

### Step 1. Xác định scope nghiệp vụ của Assignment & Assessment

Trạng thái: `Not started`

Mục tiêu:

- Xác định lifecycle đầy đủ của bài tập.
- Xác định actor và action của từng vai trò.
- Xác định loại bài tập sẽ có trong phase estimate đầu tiên.

Output dự kiến:

- Tài liệu scope nghiệp vụ cho Assignment & Assessment

Tài liệu liên quan:

- [Assignment & Assessment scope](./details/assignment-assessment/06_scope.md)

### Step 2. Bóc module con của Assignment & Assessment

Trạng thái: `Done`

Mục tiêu:

- Chia nhỏ module theo business capability.
- Làm rõ phần nào thuộc Student App, phần nào thuộc Teacher Portal, phần nào thuộc Core System.

Output dự kiến:

- Danh sách epic/module con

Tài liệu liên quan:

- [Assignment & Assessment scope](./details/assignment-assessment/06_scope.md)
- [Assignment & Assessment modules](./details/assignment-assessment/07_modules.md)

### Step 3. Bóc task theo Design / Frontend / Backend / Testing

Trạng thái: `Done`

Mục tiêu:

- Với từng module con, bóc tiếp theo 4 discipline chính.
- Xác định dependency và effort ẩn.

Output dự kiến:

- Breakdown hybrid cho Assignment & Assessment

Tài liệu liên quan:

- [Assignment & Assessment hybrid breakdown](./details/assignment-assessment/08_hybrid-breakdown.md)

### Step 4. Gán effort sơ bộ

Trạng thái: `Done`

Mục tiêu:

- Gán man-day sơ bộ cho từng dòng task chính.
- Cộng lên thành man-month theo module và theo discipline.

Output dự kiến:

- Estimate sơ bộ cho Assignment & Assessment

Tài liệu liên quan:

- [Assignment & Assessment initial estimate](./details/assignment-assessment/09_initial-estimate.md)

### Step 5. Mở rộng sang các vertical khác

Trạng thái: `In progress`

Mục tiêu:

- Sau khi có mẫu từ Assignment & Assessment, dùng cùng phương pháp cho:
  - Course / Class / Lesson structure
  - Progress & Dashboard
  - User / Role / Permission
  - Notification / Integration / Platform

Tài liệu liên quan:

- [Course / Class / Lesson scope](./details/course-class-lesson/10_scope.md)
- [Course / Class / Lesson modules](./details/course-class-lesson/11_modules.md)
- [Course / Class / Lesson hybrid breakdown](./details/course-class-lesson/12_hybrid-breakdown.md)
- [Course / Class / Lesson initial estimate](./details/course-class-lesson/13_initial-estimate.md)
- [Learning Progress & Dashboard scope](./details/learning-progress-dashboard/14_scope.md)
- [Learning Progress & Dashboard modules](./details/learning-progress-dashboard/15_modules.md)
- [Learning Progress & Dashboard hybrid breakdown](./details/learning-progress-dashboard/16_hybrid-breakdown.md)
- [Learning Progress & Dashboard initial estimate](./details/learning-progress-dashboard/17_initial-estimate.md)
- [User / Role / Permission scope](./details/user-role-permission/18_scope.md)
- [User / Role / Permission modules](./details/user-role-permission/19_modules.md)
- [User / Role / Permission hybrid breakdown](./details/user-role-permission/20_hybrid-breakdown.md)
- [User / Role / Permission initial estimate](./details/user-role-permission/21_initial-estimate.md)
- [Notification / Integration / Shared Platform scope](./details/notification-integration-shared-platform/22_scope.md)
- [Notification / Integration / Shared Platform modules](./details/notification-integration-shared-platform/23_modules.md)
- [Notification / Integration / Shared Platform hybrid breakdown](./details/notification-integration-shared-platform/24_hybrid-breakdown.md)
- [Notification / Integration / Shared Platform initial estimate](./details/notification-integration-shared-platform/25_initial-estimate.md)
- [LMS estimation summary](./90_lms-estimation-summary.md)

## 6. Thứ tự bóc tách khuyến nghị

1. Assignment & Assessment
2. Course / Class / Lesson structure
3. Learning Progress & Dashboard
4. User / Role / Permission
5. Notification / Integration / Shared Platform

## 7. Cách cập nhật tài liệu này

Sau mỗi vòng thảo luận:

- Cập nhật trạng thái của bước hiện tại.
- Thêm kết luận nếu có thay đổi.
- Link sang file chi tiết đã tạo.
- Ghi các quy ước trình bày mới để tránh lặp lại trong từng file chi tiết.

## 8. Bước kế tiếp ngay bây giờ

Bắt đầu với:

- `Step 5. Mở rộng cùng phương pháp estimate sang vertical tiếp theo`

Đây sẽ là nền để bóc chi tiết cho cả estimate client-facing và delivery-facing.

## 9. Quy ước cấu trúc file

- Các file tổng quan giữ ở root của `estimate-lms`.
- Các file bóc sâu giữ trong folder `details`.
- Trong `details`, mỗi vertical lớn có một folder riêng.
- File mới nên được đặt tên theo thứ tự tăng dần để dễ theo dõi tiến trình.
- Các file chi tiết hoàn chỉnh không để mục `Bước tiếp theo`.
- Các file chi tiết hoàn chỉnh không để mục `Khuyến nghị`.
