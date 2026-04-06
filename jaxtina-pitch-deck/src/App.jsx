import { useEffect, useEffectEvent, useState } from 'react'
import './App.css'

const slides = [
  // Slide 1: Giới thiệu
  {
    kicker: 'Jaxtina LMS',
    title: 'Nền tảng vận hành học tập toàn diện cho Jaxtina',
    lead:
      'Jaxtina LMS không chỉ là website học online — đây là nền tảng kết nối học tập, giảng dạy, vận hành và quản trị trên cùng một hệ thống dữ liệu thống nhất.',
    points: [
      'Chuẩn hóa toàn bộ hành trình: khóa học, lớp học, bài tập, chấm bài, tiến độ, vận hành.',
      'Cấu trúc theo 5 vertical cốt lõi với 40 modules chi tiết, có thể triển khai theo phase.',
      'Tích hợp thế mạnh riêng: OCR số hóa học liệu, Exam Engine tự động tạo đề, AI Video giảng dạy.',
    ],
    stats: [
      { label: 'Vertical cốt lõi', value: '5' },
      { label: 'Tổng modules', value: '40' },
      { label: 'Planning effort', value: '52.56 MM' },
    ],
  },
  // Slide 2: Tổng quan Product Scope
  {
    kicker: 'Product Scope',
    title: '5 vertical cốt lõi cấu thành nền tảng LMS',
    lead:
      'Hệ thống được thiết kế theo 5 khối nghiệp vụ độc lập, mỗi khối gồm 8 modules. Cấu trúc này cho phép triển khai theo phase, estimate chính xác và mở rộng linh hoạt.',
    metricsTitle: '5 vertical & effort',
    metrics: [
      { label: 'Assignment & Assessment', value: '208 MD — 10.40 MM' },
      { label: 'Course / Class / Lesson', value: '184 MD — 9.20 MM' },
      { label: 'Learning Progress & Dashboard', value: '183 MD — 9.15 MM' },
      { label: 'User / Role / Permission', value: '172 MD — 8.60 MM' },
      { label: 'Notification / Integration / Platform', value: '167 MD — 8.35 MM' },
    ],
    points: [
      'Mỗi vertical được bóc tách thành 8 modules với scope, effort và dependency rõ ràng.',
      'Các vertical có quan hệ phụ thuộc: User/Permission là nền tảng, Assignment & Course là lõi nghiệp vụ, Progress & Dashboard là lớp phân tích.',
      'Notification/Integration/Platform là lớp hạ tầng dùng chung phục vụ toàn bộ hệ thống.',
    ],
  },
  // Slide 3: Assignment & Assessment
  {
    kicker: 'Assignment & Assessment',
    title: 'Quản lý bài tập, chấm bài và đánh giá học tập',
    lead:
      'Vertical lớn nhất của hệ thống (208 MD). Bao phủ toàn bộ luồng từ tạo bài tập, giao bài, nộp bài, chấm điểm đến công bố kết quả. Hỗ trợ 4 loại bài tập: Quiz, Writing, Speaking, File Assignment.',
    modules: [
      { name: 'Assignment Definition & Configuration', desc: 'Tạo bài tập, chọn loại, thiết lập deadline, rule nộp bài, thang điểm, rubric', effort: '23 MD' },
      { name: 'Assignment Distribution', desc: 'Gán bài tập cho lớp/nhóm, publish, thiết lập thời gian mở/đóng', effort: '17 MD' },
      { name: 'Student Assignment Inbox & Detail', desc: 'Danh sách bài tập cho học viên, filter, xem chi tiết và trạng thái', effort: '17 MD' },
      { name: 'Submission Handling', desc: 'Nộp text, upload file/audio/video, lưu draft, nộp lại, validate', effort: '33 MD' },
      { name: 'Quiz Engine', desc: 'Trắc nghiệm, auto-grade, timer, attempt limit, điều hướng câu hỏi', effort: '39 MD' },
      { name: 'Manual Grading & Feedback', desc: 'Chấm bài thủ công, rubric scoring, feedback text/file/audio', effort: '37 MD' },
      { name: 'Result Publication & Progress Update', desc: 'Publish điểm/kết quả, học viên xem feedback, cập nhật progress', effort: '18 MD' },
      { name: 'Assignment Monitoring & Operations', desc: 'Theo dõi giao/nộp/chấm bài, completion rate, export dữ liệu', effort: '24 MD' },
    ],
    points: [
      'Quiz Engine (39 MD), Manual Grading (37 MD) và Submission Handling (33 MD) chiếm 52% effort — đây là phần phức tạp nhất.',
      'Phục vụ 4 portal: Student App, Teacher Portal, Manager Portal và Core System.',
      'Tích hợp với Exam Engine (module mở rộng) để tự động generate đề từ ngân hàng câu hỏi.',
    ],
    stats: [
      { label: 'Tổng modules', value: '8' },
      { label: 'Tổng effort', value: '208 MD' },
      { label: 'Man-month', value: '10.40' },
    ],
  },
  // Slide 4: Course / Class / Lesson Structure
  {
    kicker: 'Course / Class / Lesson',
    title: 'Nền tảng dữ liệu và cấu trúc vận hành học tập',
    lead:
      'Vertical nền tảng (184 MD) tổ chức toàn bộ cấu trúc Program → Course → Class → Lesson. Đây là data foundation ảnh hưởng đến mọi vertical khác trong hệ thống.',
    modules: [
      { name: 'Program & Course Catalog Management', desc: 'Quản lý cây cấu trúc chương trình và danh mục khóa học chuẩn', effort: '21 MD' },
      { name: 'Course Syllabus & Lesson Structure', desc: 'Tổ chức course thành unit/lesson/topic với thứ tự và logic học tập', effort: '27 MD' },
      { name: 'Learning Material Mapping', desc: 'Gắn học liệu (video, PDF, link) vào lesson, quản lý trạng thái hiển thị', effort: '21 MD' },
      { name: 'Class Lifecycle Management', desc: 'Vòng đời lớp học từ tạo đến hoàn thành với các trạng thái vận hành', effort: '23 MD' },
      { name: 'Enrollment Management', desc: 'Ghi danh, rút khỏi lớp, chuyển lớp và quản lý trạng thái enrollment', effort: '28 MD' },
      { name: 'Teacher Assignment Management', desc: 'Gán giáo viên vào lớp với vai trò chính/phụ và quản lý phân công', effort: '17 MD' },
      { name: 'Lesson Visibility & Access Control', desc: 'Kiểm soát ai nhìn thấy lesson nào, khi nào — dựa trên enrollment và class status', effort: '29 MD' },
      { name: 'Class Structure Monitoring Foundation', desc: 'Dữ liệu nền (sĩ số, trạng thái class, completion marker) cho reporting', effort: '18 MD' },
    ],
    points: [
      'Lesson Visibility (29 MD), Enrollment (28 MD) và Syllabus Structure (27 MD) chiếm 45.7% effort.',
      'Đây là platform module — ảnh hưởng trực tiếp đến progress tracking, permission logic và reporting.',
      'Backend-heavy do data model phức tạp và các quan hệ giữa class, enrollment, lesson, teacher.',
    ],
    stats: [
      { label: 'Tổng modules', value: '8' },
      { label: 'Tổng effort', value: '184 MD' },
      { label: 'Man-month', value: '9.20' },
    ],
  },
  // Slide 5: Learning Progress & Dashboard
  {
    kicker: 'Progress & Dashboard',
    title: 'Phân tích, báo cáo và giám sát vận hành học tập',
    lead:
      'Vertical phân tích (183 MD) cung cấp metrics, dashboard và alert cho tất cả stakeholder: học viên, giáo viên, học vụ và quản lý.',
    modules: [
      { name: 'Progress Data Aggregation Foundation', desc: 'Tổng hợp dữ liệu lesson, assignment, enrollment, grading làm đầu vào progress', effort: '17 MD' },
      { name: 'Progress Calculation Engine', desc: 'Tính progress %, completion status, overdue metric, score aggregation', effort: '21 MD' },
      { name: 'Student Progress Dashboard', desc: 'Tiến độ cá nhân, completion theo lesson/assignment, overdue, recent result', effort: '21 MD' },
      { name: 'Teacher Class Progress Dashboard', desc: 'Completion rate lớp, submission/grading status, học viên chậm tiến độ', effort: '23 MD' },
      { name: 'Academic Operations Monitoring', desc: 'Lớp có rủi ro vận hành, bài chưa chấm, backlog follow-up', effort: '24 MD' },
      { name: 'Management KPI Dashboard', desc: 'KPI vĩ mô: completion, score trend, overdue, grading time', effort: '28 MD' },
      { name: 'Alert & Risk Signal Engine', desc: 'Xác định học viên/lớp/bài theo rule, sinh risk flags tự động', effort: '22 MD' },
      { name: 'Drill-down & Reporting View', desc: 'Đi từ KPI tổng hợp xuống chi tiết class/student/assignment', effort: '27 MD' },
    ],
    points: [
      'Management Dashboard (28 MD), Drill-down (27 MD) và Operations Monitoring (24 MD) chiếm 43.2% effort.',
      '~69 MD trong 183 MD là backend/metrics engine — phần ẩn nhưng phức tạp nhất.',
      'Phụ thuộc hoàn toàn vào dữ liệu chính xác từ Assignment và Course/Class vertical.',
    ],
    stats: [
      { label: 'Tổng modules', value: '8' },
      { label: 'Tổng effort', value: '183 MD' },
      { label: 'Man-month', value: '9.15' },
    ],
  },
  // Slide 6: User / Role / Permission
  {
    kicker: 'User / Role / Permission',
    title: 'Bảo mật, phân quyền và kiểm soát truy cập toàn hệ thống',
    lead:
      'Vertical xuyên suốt (172 MD) quản lý 5 vai trò: Student, Teacher, Academic Ops, Manager, Admin. Kết hợp Role + Permission + Access Context để kiểm tra quyền ở runtime.',
    modules: [
      { name: 'User Account Lifecycle Management', desc: 'Vòng đời tài khoản: tạo, cập nhật, khóa, reset mật khẩu', effort: '20 MD' },
      { name: 'Authentication & Session Management', desc: 'Xác thực người dùng, quản lý phiên đăng nhập và token lifecycle', effort: '24 MD' },
      { name: 'Role Model Management', desc: 'Quản lý bộ role chuẩn và gán role cho user', effort: '17 MD' },
      { name: 'Permission Matrix Management', desc: 'Ma trận quyền thao tác theo role, mapping permission vào role', effort: '22 MD' },
      { name: 'Access Context Binding', desc: 'Gắn user với phạm vi dữ liệu: class, course, program, center', effort: '25 MD' },
      { name: 'Runtime Authorization Engine', desc: 'Kiểm tra quyền theo role + permission + context ở runtime', effort: '26 MD' },
      { name: 'Admin Access & Security Governance', desc: 'Lớp quản trị cho tác vụ nhạy cảm, bảo vệ vùng admin', effort: '18 MD' },
      { name: 'Audit Log & Access Traceability', desc: 'Ghi nhận và truy vết hành động truy cập/quản trị quan trọng', effort: '20 MD' },
    ],
    points: [
      'Runtime Authorization (26 MD), Access Context (25 MD) và Authentication (24 MD) chiếm 43.6% effort.',
      'Authorization logic tích hợp với Lesson Visibility và Permission across all modules.',
      'Backend và testing effort cao hơn nhiều so với UI complexity — rủi ro regression cao nhất hệ thống.',
    ],
    stats: [
      { label: 'Tổng modules', value: '8' },
      { label: 'Tổng effort', value: '172 MD' },
      { label: 'Man-month', value: '8.60' },
    ],
  },
  // Slide 7: Notification / Integration / Shared Platform
  {
    kicker: 'Notification / Integration',
    title: 'Hạ tầng dùng chung, tích hợp bên ngoài và xử lý bất đồng bộ',
    lead:
      'Vertical hạ tầng (167 MD) phục vụ toàn bộ hệ thống: notification đa kênh, quản lý file/media, tích hợp CRM/ERP, background job và monitoring.',
    modules: [
      { name: 'Notification Event & Template Config', desc: 'Quản lý event, template, mapping event → audience → channel', effort: '19 MD' },
      { name: 'In-app Notification Delivery', desc: 'Notification center, danh sách, read/unread state, deep link', effort: '19 MD' },
      { name: 'External Communication Channel', desc: 'Gửi notification qua email/SMS/Zalo, retry, tracking trạng thái', effort: '19 MD' },
      { name: 'File & Media Handling Service', desc: 'Upload/download file/media, metadata, secure access, validation', effort: '28 MD' },
      { name: 'External System Integration Adapter', desc: 'Adapter tích hợp CRM/ERP, payment, schedule — mapping & sync', effort: '23 MD' },
      { name: 'Background Job Orchestration', desc: 'Điều phối queue/job, retry mechanism, scheduled job', effort: '20 MD' },
      { name: 'Export & Operational Logging', desc: 'Export CSV/Excel, log notification/integration/job, trace event', effort: '19 MD' },
      { name: 'Technical Monitoring & Failure Handling', desc: 'Theo dõi failed job/notification, retry/reprocess, alert', effort: '20 MD' },
    ],
    points: [
      'File & Media (28 MD), Integration Adapter (23 MD) và Job Orchestration (20 MD) chiếm 42.5% effort.',
      'Rất backend-heavy: 70 MD backend trong tổng 167 MD.',
      'Async path và failure/retry handling là complexity driver chính — dễ underestimate nếu chỉ nhìn UI.',
    ],
    stats: [
      { label: 'Tổng modules', value: '8' },
      { label: 'Tổng effort', value: '167 MD' },
      { label: 'Man-month', value: '8.35' },
    ],
  },
  // Slide 8: OCR & Exam Engine
  {
    kicker: 'OCR & Exam Engine',
    title: 'Số hóa học liệu và tự động tạo đề thi từ tài nguyên có sẵn',
    lead:
      'Hai module mở rộng được phát triển song song với LMS core, tận dụng thế mạnh công nghệ của đội ngũ để tạo lợi thế cạnh tranh cho Jaxtina.',
    modules: [
      { name: 'Document Digitization Engine', desc: 'Nhận dạng và trích xuất nội dung từ ảnh chụp, scan, PDF thành dữ liệu có cấu trúc', effort: '' },
      { name: 'Multi-format Input Processing', desc: 'Xử lý đa định dạng: giấy in, viết tay, PDF, ảnh chụp tài liệu', effort: '' },
      { name: 'Content Structure Extraction', desc: 'Tách nội dung thành câu hỏi, đáp án, heading, paragraph để đưa vào LMS', effort: '' },
      { name: 'Learning Material Auto-Import', desc: 'Tự động import kết quả OCR vào hệ thống học liệu và ngân hàng câu hỏi', effort: '' },
      { name: 'Question Bank Management', desc: 'Quản lý ngân hàng câu hỏi theo chủ đề, level, skill, tag', effort: '' },
      { name: 'Exam Template & Rule Engine', desc: 'Thiết lập template đề thi: số câu, phân bố level, thời gian, cấu trúc', effort: '' },
      { name: 'Auto Exam Generation', desc: 'Tự động generate đề thi từ ngân hàng câu hỏi theo rule đã thiết lập', effort: '' },
      { name: 'Exam Variant & Anti-cheat', desc: 'Tạo nhiều phiên bản đề, xáo trộn câu hỏi/đáp án, chống gian lận', effort: '' },
    ],
    points: [
      'OCR giúp Jaxtina số hóa nhanh kho tài liệu giấy hiện có — tiết kiệm hàng trăm giờ nhập liệu thủ công.',
      'Exam Engine kết nối trực tiếp với Quiz Engine trong Assignment vertical — tạo đề thi tự động từ ngân hàng câu hỏi.',
      'Hai module này là lợi thế cạnh tranh mà các giải pháp LMS thông thường không có sẵn.',
    ],
    quote:
      'Thay vì nhập liệu thủ công từng câu hỏi, Jaxtina chỉ cần scan tài liệu — hệ thống tự trích xuất, phân loại và sẵn sàng tạo đề.',
  },
  // Slide 9: AI Video Generation
  {
    kicker: 'AI Video',
    title: 'Tự động tạo video giảng dạy tiếng Anh bằng AI',
    lead:
      'Module AI Video cho phép tạo video bài giảng tự động, giảm chi phí sản xuất content và scale nhanh kho học liệu. Video demo đã được gửi đến Jaxtina.',
    points: [
      'Tự động generate video giảng dạy tiếng Anh từ script/nội dung bài học có sẵn.',
      'Giảm đáng kể chi phí sản xuất video so với quay truyền thống — cho phép scale content nhanh chóng.',
      'Kết nối với Course/Lesson vertical: video được tạo tự động gắn trực tiếp vào lesson trong LMS.',
    ],
    quote:
      'AI Video giúp Jaxtina tạo hàng trăm video bài giảng chất lượng mà không cần studio hay đội quay phim.',
  },
  // Slide 10: Effort Overview & Delivery
  {
    kicker: 'Effort & Timeline',
    title: 'Tổng quan effort và timeline triển khai',
    lead:
      'Estimate hiện tại cho toàn bộ LMS core: 914 MD base effort, cộng overhead 15% cho planning thực tế. Timeline phụ thuộc trực tiếp vào staffing strategy.',
    metricsTitle: 'Effort tổng hợp',
    metrics: [
      { label: 'Base effort', value: '914 MD — 45.70 MM' },
      { label: 'Planning effort (+15%)', value: '1,051 MD — 52.56 MM' },
      { label: 'Backend (nặng nhất)', value: '344 MD — 37.6%' },
      { label: 'Frontend', value: '237 MD — 25.9%' },
    ],
    points: [
      'Lean team (5 FTE): 10-12 tháng | Balanced team (6 FTE): 8-10 tháng | Aggressive (8 FTE): 6-8 tháng.',
      'Backend chiếm 37.6% effort — quyết định mạnh đến timeline và cần được ưu tiên staffing.',
      'Kịch bản balanced team được khuyến nghị cho giai đoạn hiện tại.',
    ],
    stats: [
      { label: 'Lean team', value: '10-12 tháng' },
      { label: 'Balanced team', value: '8-10 tháng' },
      { label: 'Aggressive', value: '6-8 tháng' },
    ],
  },
  // Slide 11: Phase Strategy
  {
    kicker: 'Phase Strategy',
    title: 'Triển khai theo phase để có giá trị sớm và giảm rủi ro',
    lead:
      'Cách đi đúng không phải build full scope một lần, mà ra được LMS Core MVP trước rồi mở rộng theo nhu cầu thực tế.',
    metricsTitle: '3 phase đề xuất',
    metrics: [
      { label: 'Phase 1 — LMS Core MVP', value: 'Assignment core, Course/Class/Lesson core, Permission core, Notification cơ bản, Progress cơ bản' },
      { label: 'Phase 2 — Operations & Reporting', value: 'Dashboard nâng cao, Alert engine, Reporting, Logging, OCR & Exam Engine' },
      { label: 'Phase 3 — Platform Expansion', value: 'Integration đa hệ thống, Notification đa kênh, Governance, AI Video, Scale product' },
    ],
    points: [
      'Phase 1 tập trung vào core workflow: giao bài → nộp bài → chấm bài → xem tiến độ.',
      'Phase 2 mở rộng khả năng vận hành và đưa OCR/Exam Engine vào production.',
      'Phase 3 nâng cấp thành platform hoàn chỉnh với tích hợp bên ngoài và AI Video.',
    ],
  },
  // Slide 12: Decision Ask
  {
    kicker: 'Decision Ask',
    title: 'Điều cần chốt hôm nay là hướng đi, không phải từng màn hình',
    lead:
      'Với baseline estimate và cấu trúc module rõ ràng, Jaxtina có thể chuyển ngay sang bước chốt MVP scope và staffing plan.',
    points: [
      'Đồng ý scope 5 vertical + 40 modules làm baseline cho LMS.',
      'Đồng ý triển khai theo chiến lược phase-based rollout, ưu tiên MVP core.',
      'Đồng ý dùng estimate hiện tại làm cơ sở cho staffing plan và roadmap chi tiết.',
    ],
    stats: [
      { label: 'Quyết định cần chốt', value: '3' },
      { label: 'Baseline planning', value: '52.56 MM' },
      { label: 'Kịch bản khuyến nghị', value: 'Balanced team' },
    ],
  },
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const goPrev = () => {
    setCurrentSlide((value) => (value > 0 ? value - 1 : value))
  }

  const goNext = () => {
    setCurrentSlide((value) =>
      value < slides.length - 1 ? value + 1 : value,
    )
  }

  const onKeyDown = useEffectEvent((event) => {
    if (event.key === 'ArrowRight') {
      goNext()
    }

    if (event.key === 'ArrowLeft') {
      goPrev()
    }
  })

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const slide = slides[currentSlide]
  const progress = ((currentSlide + 1) / slides.length) * 100

  return (
    <div className="deck-shell">
      <div className="deck-grid">
        <aside className="deck-sidebar">
          <div className="brand-block">
            <p className="brand-tag">Jaxtina Product Pitch</p>
            <h1>Jaxtina LMS</h1>
            <p className="brand-copy">
              Nền tảng vận hành học tập cho Jaxtina và các đối tác giáo dục.
            </p>
          </div>

          <div className="slide-list">
            {slides.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={`slide-pill ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <small>{item.kicker}</small>
              </button>
            ))}
          </div>
        </aside>

        <main className="slide-stage">
          <div className="stage-header">
            <div>
              <p className="eyebrow">{slide.kicker}</p>
              <div className="stage-progress" aria-hidden="true">
                <span style={{ width: `${progress}%` }} />
              </div>
            </div>
            <div className="stage-meta">
              <span>
                {currentSlide + 1} / {slides.length}
              </span>
              <span>Arrow Left / Right</span>
            </div>
          </div>

          <section className="slide-card">
            <div className="slide-copy">
              <h2>{slide.title}</h2>
              <p className="lead">{slide.lead}</p>

              <div className="point-list">
                {slide.points?.map((point) => (
                  <article key={point} className="point-card">
                    <div className="point-marker" />
                    <p>{point}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="slide-side">
              {slide.modules ? (
                <section className="info-panel modules-panel">
                  <p className="panel-label">Modules</p>
                  <div className="module-list">
                    {slide.modules.map((mod, i) => (
                      <article key={mod.name} className="module-item">
                        <span className="module-num">{String(i + 1).padStart(2, '0')}</span>
                        <div className="module-info">
                          <strong>{mod.name}</strong>
                          <p>{mod.desc}</p>
                          {mod.effort ? <span className="module-effort">{mod.effort}</span> : null}
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              {slide.metrics ? (
                <section className="info-panel">
                  <p className="panel-label">
                    {slide.metricsTitle ?? 'Key Highlights'}
                  </p>
                  <div className="metric-grid">
                    {slide.metrics.map((metric) => (
                      <article key={`${metric.label}-${metric.value}`} className="metric-card">
                        <span>{metric.label}</span>
                        <strong>{metric.value}</strong>
                      </article>
                    ))}
                  </div>
                </section>
              ) : null}

              {slide.stats ? (
                <section className="stats-row">
                  {slide.stats.map((stat) => (
                    <article key={`${stat.label}-${stat.value}`} className="stat-card">
                      <span>{stat.label}</span>
                      <strong>{stat.value}</strong>
                    </article>
                  ))}
                </section>
              ) : null}

              {slide.quote ? (
                <blockquote className="quote-card">{slide.quote}</blockquote>
              ) : null}
            </div>
          </section>

          <nav className="deck-nav" aria-label="Slide navigation">
            <button
              type="button"
              className="nav-button secondary"
              onClick={goPrev}
              disabled={currentSlide === 0}
            >
              Prev
            </button>
            <button
              type="button"
              className="nav-button primary"
              onClick={goNext}
              disabled={currentSlide === slides.length - 1}
            >
              Next
            </button>
          </nav>
        </main>
      </div>
    </div>
  )
}

export default App
