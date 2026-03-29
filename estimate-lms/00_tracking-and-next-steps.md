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

- [Assignment & Assessment scope](./details/06_assignment-assessment-scope.md)

### Step 2. Bóc module con của Assignment & Assessment

Trạng thái: `Done`

Mục tiêu:

- Chia nhỏ module theo business capability.
- Làm rõ phần nào thuộc Student App, phần nào thuộc Teacher Portal, phần nào thuộc Core System.

Output dự kiến:

- Danh sách epic/module con

Tài liệu liên quan:

- [Assignment & Assessment scope](./details/06_assignment-assessment-scope.md)
- [Assignment & Assessment modules](./details/07_assignment-assessment-modules.md)

### Step 3. Bóc task theo Design / Frontend / Backend / Testing

Trạng thái: `Done`

Mục tiêu:

- Với từng module con, bóc tiếp theo 4 discipline chính.
- Xác định dependency và effort ẩn.

Output dự kiến:

- Breakdown hybrid cho Assignment & Assessment

Tài liệu liên quan:

- [Assignment & Assessment hybrid breakdown](./details/08_assignment-assessment-hybrid-breakdown.md)

### Step 4. Gán effort sơ bộ

Trạng thái: `Done`

Mục tiêu:

- Gán man-day sơ bộ cho từng dòng task chính.
- Cộng lên thành man-month theo module và theo discipline.

Output dự kiến:

- Estimate sơ bộ cho Assignment & Assessment

Tài liệu liên quan:

- [Assignment & Assessment initial estimate](./details/09_assignment-assessment-initial-estimate.md)

### Step 5. Mở rộng sang các vertical khác

Trạng thái: `Ready to start`

Mục tiêu:

- Sau khi có mẫu từ Assignment & Assessment, dùng cùng phương pháp cho:
  - Course / Class / Lesson structure
  - Progress & Dashboard
  - User / Role / Permission
  - Notification / Integration / Platform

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

## 8. Bước kế tiếp ngay bây giờ

Bắt đầu với:

- `Step 5. Mở rộng cùng phương pháp estimate sang vertical tiếp theo`

Đây sẽ là nền để bóc chi tiết cho cả estimate client-facing và delivery-facing.

## 9. Quy ước cấu trúc file

- Các file tổng quan giữ ở root của `estimate-lms`.
- Các file bóc sâu theo module giữ trong folder `details`.
- File mới nên được đặt tên theo thứ tự tăng dần để dễ theo dõi tiến trình.
