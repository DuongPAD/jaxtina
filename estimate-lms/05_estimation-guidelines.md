# 05. Nguyên Tắc Estimate

## 1. Mục tiêu

Tài liệu này giúp tránh estimate thiếu effort khi bóc tách LMS.

## 2. Quy tắc chung

- Không estimate chỉ theo màn hình.
- Không estimate chỉ theo số API.
- Không estimate chỉ theo module business mà quên phần dùng chung.
- Không gộp toàn bộ “backend” hoặc “testing” thành một cục lớn thiếu căn cứ.

## 3. Trình tự estimate khuyến nghị

1. Chốt scope level 1 theo vertical.
2. Bóc mỗi vertical theo Design, Frontend, Backend, Testing.
3. Bóc tiếp thành task nhỏ.
4. Đánh dấu độ phức tạp: S / M / L / XL.
5. Estimate theo man-day.
6. Cộng effort và quy đổi man-month.
7. Cộng thêm contingency.

## 4. Những yếu tố làm tăng effort LMS

- Nhiều loại bài tập khác nhau
- Chấm bài speaking/writing có rubric phức tạp
- Nhiều vai trò và phân quyền
- Nhiều dashboard và báo cáo
- Tích hợp hệ thống ngoài
- File upload/audio/video
- Multi-tenant hoặc white-label
- Cấu hình hóa cho nhiều đối tác giáo dục

## 5. Những effort bắt buộc phải tính

- Discovery / clarification
- UX flow revision
- API contract alignment
- Bug fixing
- Regression test
- UAT support
- Deployment / release
- Hypercare sau go-live

## 6. Gợi ý quy đổi

Ví dụ quy đổi nội bộ:

- 1 man-month = 20 man-day

Có thể dùng thêm contingency:

- 10% nếu scope rõ và ít tích hợp
- 15%-20% nếu scope còn mở hoặc có nhiều dependency

## 7. Kết luận

Estimate tốt không chỉ là cộng đầu việc.

Estimate tốt là:

- đúng cấu trúc,
- đúng dependency,
- đúng effort ẩn,
- và đúng mức uncertainty của dự án.
