# LMS Estimation Workspace

Bộ tài liệu này dùng để bóc tách khối lượng công việc phát triển một hệ thống LMS theo hướng kết hợp:

- Chia theo chiều dọc để thuận tiện trình bày scope, báo giá và chốt phạm vi với client.
- Chia theo chiều ngang để thuận tiện giao việc, lập kế hoạch delivery và quản lý nguồn lực nội bộ.
- Kết hợp cả hai để estimate effort theo man-month rõ ràng hơn.

## Cách dùng bộ tài liệu

1. Đọc [Tổng quan scope LMS](./01_scope-overview.md) để nắm các khối nghiệp vụ lớn.
2. Đọc [Bóc tách theo chiều dọc](./02_vertical-estimation.md) để nhìn theo từng nhóm sản phẩm hoặc portal.
3. Đọc [Bóc tách theo chiều ngang](./03_horizontal-delivery-breakdown.md) để nhìn theo discipline.
4. Đọc [Ma trận estimate kết hợp](./04_hybrid-estimation-matrix.md) để quy đổi thành effort thực tế.
5. Đọc [Nguyên tắc estimate](./05_estimation-guidelines.md) trước khi chốt man-month và giá.

## Kết luận làm việc

Với LMS, nếu chỉ chia theo chiều dọc thì dễ báo giá nhưng khó điều phối đội phát triển.

Nếu chỉ chia theo chiều ngang thì dễ vận hành delivery nhưng khó giải thích với client scope nào tạo ra giá trị gì.

Vì vậy, cách phù hợp nhất là:

- Level 1: chia theo khối sản phẩm/chức năng lớn.
- Level 2: trong từng khối, chia tiếp theo Design, Frontend, Backend, Testing.
- Level 3: trong từng discipline, bóc tiếp ra các đầu việc nhỏ.

Đây là mô hình kết hợp đủ dễ hiểu cho cả client, BA/PO, PM và team delivery.
