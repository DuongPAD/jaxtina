# 90. LMS Estimation Summary

## 1. Mục tiêu tài liệu

Tài liệu này dùng để pitch nội bộ nhóm và nhìn nhanh toàn bộ bức tranh estimate của LMS.

Tài liệu này trả lời 4 câu hỏi chính:

- LMS hiện đang gồm những khối scope nào?
- Mỗi khối đang có effort sơ bộ bao nhiêu?
- Tổng effort toàn hệ thống hiện tại là bao nhiêu?
- Với các staffing scenario khác nhau thì timeline triển khai tham chiếu sẽ là bao lâu?

## 2. Phạm vi estimate hiện tại

Bộ estimate hiện tại đã bóc xong 5 vertical chính của LMS core:

1. Assignment & Assessment
2. Course / Class / Lesson Structure
3. Learning Progress & Dashboard
4. User / Role / Permission
5. Notification / Integration / Shared Platform

Đây là 5 khối đủ để tạo nên một LMS core dùng được cho:

- học viên học và làm bài
- giáo viên giao bài, chấm bài
- học vụ/quản lý theo dõi lớp và tiến độ
- hệ thống vận hành ổn định với permission, notification, integration và shared services

## 3. Các vertical và link chi tiết

### 3.1. Assignment & Assessment

Mô tả ngắn:

- Khối nghiệp vụ cốt lõi của LMS, bao gồm giao bài, nộp bài, quiz, chấm bài, feedback, kết quả và monitoring liên quan đến assignment.

Chi tiết:

- [Scope](./details/assignment-assessment/06_scope.md)
- [Modules](./details/assignment-assessment/07_modules.md)
- [Hybrid breakdown](./details/assignment-assessment/08_hybrid-breakdown.md)
- [Initial estimate](./details/assignment-assessment/09_initial-estimate.md)

### 3.2. Course / Class / Lesson Structure

Mô tả ngắn:

- Khối nền tảng dữ liệu và vận hành học tập, bao gồm program, course, class, lesson, enrollment, teacher assignment và visibility.

Chi tiết:

- [Scope](./details/course-class-lesson/10_scope.md)
- [Modules](./details/course-class-lesson/11_modules.md)
- [Hybrid breakdown](./details/course-class-lesson/12_hybrid-breakdown.md)
- [Initial estimate](./details/course-class-lesson/13_initial-estimate.md)

### 3.3. Learning Progress & Dashboard

Mô tả ngắn:

- Khối theo dõi tiến độ và quản trị dữ liệu học tập, bao gồm progress engine, dashboard cho học viên/giáo viên/học vụ/quản lý, alert và drill-down reporting.

Chi tiết:

- [Scope](./details/learning-progress-dashboard/14_scope.md)
- [Modules](./details/learning-progress-dashboard/15_modules.md)
- [Hybrid breakdown](./details/learning-progress-dashboard/16_hybrid-breakdown.md)
- [Initial estimate](./details/learning-progress-dashboard/17_initial-estimate.md)

### 3.4. User / Role / Permission

Mô tả ngắn:

- Khối nền tảng kiểm soát truy cập, bao gồm account, authentication, role, permission, access context, authorization, audit và governance.

Chi tiết:

- [Scope](./details/user-role-permission/18_scope.md)
- [Modules](./details/user-role-permission/19_modules.md)
- [Hybrid breakdown](./details/user-role-permission/20_hybrid-breakdown.md)
- [Initial estimate](./details/user-role-permission/21_initial-estimate.md)

### 3.5. Notification / Integration / Shared Platform

Mô tả ngắn:

- Khối dịch vụ dùng chung và tích hợp ngoài hệ thống, bao gồm notification, file/media, background jobs, integration adapter, export, logging và monitoring.

Chi tiết:

- [Scope](./details/notification-integration-shared-platform/22_scope.md)
- [Modules](./details/notification-integration-shared-platform/23_modules.md)
- [Hybrid breakdown](./details/notification-integration-shared-platform/24_hybrid-breakdown.md)
- [Initial estimate](./details/notification-integration-shared-platform/25_initial-estimate.md)

## 4. Bảng tổng hợp effort theo vertical

| Vertical | Base Man-day | Base Man-month | Ghi chú |
|---|---:|---:|---|
| Assignment & Assessment | 208 | 10.40 | Core value, nặng ở quiz, grading, submission |
| Course / Class / Lesson Structure | 184 | 9.20 | Nền dữ liệu và visibility học tập |
| Learning Progress & Dashboard | 183 | 9.15 | Nặng ở metrics, dashboard, drill-down |
| User / Role / Permission | 172 | 8.60 | Nặng ở authorization, context, audit |
| Notification / Integration / Shared Platform | 167 | 8.35 | Backend/platform-heavy, nhiều service dùng chung |
| **Tổng** | **914** | **45.70** | Base effort chưa gồm overhead dự án |

## 5. Bảng tổng hợp effort theo discipline

| Discipline | Total Man-day | Total Man-month |
|---|---:|---:|
| Design | 153 | 7.65 |
| Frontend | 237 | 11.85 |
| Backend | 344 | 17.20 |
| Testing | 180 | 9.00 |
| **Tổng** | **914** | **45.70** |

## 6. Cách hiểu đúng về con số tổng

`45.70 man-month` là `effort cộng gộp`, không phải `timeline triển khai`.

Estimate hiện tại là `base effort`, chưa bao gồm:

- BA/PO clarification
- Solution architecture
- DevOps / CI-CD / môi trường
- Project management
- UAT support mở rộng
- Hypercare sau go-live
- Contingency cho thay đổi scope hoặc dependency mở

## 7. Gợi ý cộng overhead ở level dự án

Nếu dùng cho planning thực tế, nên cộng thêm overhead:

- `10%` nếu scope rất rõ và ít dependency ngoài
- `15%` nếu scope ở mức tương đối rõ, vẫn còn một số uncertainty
- `20%` nếu còn nhiều dependency, integration hoặc thay đổi requirement

### Tổng effort sau overhead

| Mức overhead | Total Man-day | Total Man-month |
|---|---:|---:|
| Base effort | 914.0 | 45.70 |
| Base + 10% | 1005.4 | 50.27 |
| Base + 15% | 1051.1 | 52.56 |
| Base + 20% | 1096.8 | 54.84 |

Khuyến nghị nội bộ:

- Nếu dùng để planning ban đầu, nên lấy mốc `Base + 15%`
- Tức khoảng `1,051 MD` tương đương `52.56 MM`

## 8. Timeline tham chiếu theo staffing

Để nội bộ dễ hình dung, dưới đây là timeline tham chiếu theo `planning effort = 52.56 MM` với giả định:

- 1 MM = 20 MD
- Nhân sự có thể chạy song song hợp lý
- Không tính giai đoạn kéo dài bất thường do dependency bên client

### Scenario A. Lean team

Giả định team:

- 1 Product Designer
- 1 Frontend
- 2 Backend
- 1 QA
- 1 PM/BA dùng chung

FTE delivery tương đương: khoảng `5`

Timeline tham chiếu:

- `52.56 MM / 5 FTE = khoảng 10.5 tháng`

Timeline thực tế nên dự trù:

- khoảng `10-12 tháng`

### Scenario B. Balanced team

Giả định team:

- 1 Product Designer
- 2 Frontend
- 2 Backend
- 1 QA
- 1 PM/BA dùng chung

FTE delivery tương đương: khoảng `6`

Timeline tham chiếu:

- `52.56 MM / 6 FTE = khoảng 8.8 tháng`

Timeline thực tế nên dự trù:

- khoảng `8-10 tháng`

### Scenario C. Aggressive team

Giả định team:

- 1 Product Designer
- 2 Frontend
- 3 Backend
- 2 QA
- 1 PM/BA dùng chung

FTE delivery tương đương: khoảng `8`

Timeline tham chiếu:

- `52.56 MM / 8 FTE = khoảng 6.6 tháng`

Timeline thực tế nên dự trù:

- khoảng `6-8 tháng`

## 9. Góc nhìn phase để pitch nội bộ

Nếu cần thảo luận theo phase thay vì build full scope một lần, có thể dùng logic:

### Phase 1. LMS Core MVP

Ưu tiên:

- Assignment & Assessment bản core
- Course / Class / Lesson Structure bản core
- User / Role / Permission bản core
- Notification in-app + email cơ bản
- Progress dashboard ở mức cơ bản

Mục tiêu:

- Có một LMS dùng được cho học viên, giáo viên và học vụ
- Chạy được bài tập, chấm bài, lớp học, lesson, permission và progress cơ bản

### Phase 2. Operations & Reporting Enhancement

Ưu tiên:

- Management dashboard nâng cao
- Drill-down reporting
- Alert/risk signal
- Export/logging nâng cao
- Monitoring/integration mở rộng

### Phase 3. Platform Expansion

Ưu tiên:

- Tăng số integration
- Tăng kênh notification
- Governance sâu hơn
- Tối ưu platform service và khả năng scale

## 10. Thông điệp chính để pitch nội bộ

1. LMS này không chỉ là vài màn hình học online, mà là một hệ thống gồm 5 vertical lớn có phụ thuộc chéo rất mạnh.
2. Tổng base effort hiện tại là `914 MD`, tương đương `45.70 MM`; nếu planning thực tế nên nhìn ở khoảng `52.56 MM` với overhead 15%.
3. Backend hiện là discipline nặng nhất với `344 MD`, tức `17.20 MM`, nên staffing và kiến trúc backend sẽ quyết định lớn đến timeline.
4. Nếu đi theo staffing cân bằng, timeline tham chiếu phù hợp là khoảng `8-10 tháng`.
5. Nếu muốn rút ngắn timeline, cần chấp nhận tăng staffing hoặc giảm scope phase 1.

## 11. Kết luận

Bộ estimate hiện tại đã đủ để:

- pitch nội bộ nhóm
- so sánh phương án staffing
- thảo luận phase triển khai
- chuẩn bị bước tiếp theo là chốt `MVP scope` và `roadmap phase`

Tài liệu liên quan:

- [Tracking and next steps](./00_tracking-and-next-steps.md)
- [Details index](./details/README.md)
