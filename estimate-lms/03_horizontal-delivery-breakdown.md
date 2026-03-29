# 03. Bóc Tách Theo Chiều Ngang

## 1. Khi nào dùng cách chia theo chiều ngang

Cách chia này phù hợp khi:

- Lập kế hoạch delivery
- Chia việc cho team
- Xác định dependency giữa design, FE, BE, QA
- Quản lý capacity theo discipline

## 2. 4 nhóm delivery chính

### 2.1. Design

Các đầu việc lớn:

- Product flow / user flow
- Information architecture
- Wireframe
- UI design
- Design system / component guideline
- Prototype cho các luồng quan trọng
- UX review và handoff

### 2.2. Frontend

Các đầu việc lớn:

- App shell / routing / layout
- Authentication flow phía client
- Reusable components
- Form handling / validation
- State management
- API integration
- File upload / media viewer
- Error states / empty states / loading states
- Responsive behavior

### 2.3. Backend

Các đầu việc lớn:

- Database design
- Domain model
- API design
- Authentication / authorization
- Business logic
- File handling
- Notification jobs
- Reporting queries
- Integration adapters
- Logging / audit / monitoring

### 2.4. Testing

Các đầu việc lớn:

- Test planning
- Test case design
- Functional testing
- Integration testing
- Regression testing
- UAT support
- Bug verification
- Release validation

## 3. Các lớp effort ngang thường bị quên

Ngoài 4 nhóm chính ở trên, khi estimate thực tế thường phải bổ sung:

- BA/PO clarification
- Solution architecture
- DevOps / environment setup
- Project management
- Data migration nếu có
- Security review nếu có
- Production support / hypercare

## 4. Điểm mạnh của cách chia này

- Dễ lập kế hoạch nhân sự.
- Dễ nhìn bottleneck đội ngũ.
- Dễ quản lý dependency giữa các nhóm.

## 5. Điểm yếu của cách chia này

- Khó giải thích với client hệ thống gồm những gì.
- Khó phản ánh giá trị business của từng phần.
- Nếu chỉ nhìn ngang, dễ mất bức tranh module.

## 6. Kết luận

Chiều ngang là lớp quản trị delivery nội bộ.

Muốn estimate sát thực tế, nên map nó vào từng vertical/module cụ thể.

Xem tiếp:

- [04. Ma trận estimate kết hợp](./04_hybrid-estimation-matrix.md)
