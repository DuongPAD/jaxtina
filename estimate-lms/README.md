# LMS Estimation Workspace

Bộ tài liệu này dùng để bóc tách khối lượng công việc phát triển một hệ thống LMS theo hướng kết hợp:

- Chia theo chiều dọc để thuận tiện trình bày scope, báo giá và chốt phạm vi với client.
- Chia theo chiều ngang để thuận tiện giao việc, lập kế hoạch delivery và quản lý nguồn lực nội bộ.
- Kết hợp cả hai để estimate effort theo man-month rõ ràng hơn.

## Cách dùng bộ tài liệu

1. Đọc [Tracking and next steps](./00_tracking-and-next-steps.md) để biết trạng thái hiện tại và bước tiếp theo.
2. Đọc [Tổng quan scope LMS](./01_scope-overview.md) để nắm các khối nghiệp vụ lớn.
3. Đọc [Bóc tách theo chiều dọc](./02_vertical-estimation.md) để nhìn theo từng nhóm sản phẩm hoặc portal.
4. Đọc [Bóc tách theo chiều ngang](./03_horizontal-delivery-breakdown.md) để nhìn theo discipline.
5. Đọc [Ma trận estimate kết hợp](./04_hybrid-estimation-matrix.md) để quy đổi thành effort thực tế.
6. Đọc [Nguyên tắc estimate](./05_estimation-guidelines.md) trước khi chốt man-month và giá.
7. Khi bóc sâu từng scope, xem trong folder [details](./details/README.md).
8. Trong `details`, mỗi vertical lớn sẽ có một folder riêng để dễ mở rộng và theo dõi.
9. Khi cần pitch nội bộ hoặc nhìn nhanh effort tổng, xem [LMS estimation summary](./90_lms-estimation-summary.md).

## Cấu trúc thư mục

- `estimate-lms/`
  - Các file khung, nguyên tắc và tracking tổng
- `estimate-lms/details/`
  - Các folder bóc sâu theo từng vertical
  - Mỗi vertical có các file theo tiến trình `scope -> modules -> hybrid -> estimate`

## Kết luận làm việc

Với LMS, nếu chỉ chia theo chiều dọc thì dễ báo giá nhưng khó điều phối đội phát triển.

Nếu chỉ chia theo chiều ngang thì dễ vận hành delivery nhưng khó giải thích với client scope nào tạo ra giá trị gì.

Vì vậy, cách phù hợp nhất là:

- Level 1: chia theo khối sản phẩm/chức năng lớn.
- Level 2: trong từng khối, chia tiếp theo Design, Frontend, Backend, Testing.
- Level 3: trong từng discipline, bóc tiếp ra các đầu việc nhỏ.

Đây là mô hình kết hợp đủ dễ hiểu cho cả client, BA/PO, PM và team delivery.
