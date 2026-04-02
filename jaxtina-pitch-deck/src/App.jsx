import { useEffect, useEffectEvent, useState } from 'react'
import './App.css'

const slides = [
  {
    kicker: 'Jaxtina LMS',
    title: 'Từ hệ thống học tập nội bộ đến nền tảng giáo dục có thể đóng gói',
    lead:
      'Jaxtina LMS được định vị là một nền tảng vận hành học tập, không chỉ là một website học online hay một cổng quản trị lớp học.',
    points: [
      'Chuẩn hóa toàn bộ hành trình từ khóa học, lớp học, bài tập, chấm bài, tiến độ đến vận hành.',
      'Giúp Jaxtina dùng nội bộ trước nhưng vẫn giữ cấu trúc đủ tốt để productize cho đối tác khác.',
      'Biến phần mềm từ chi phí vận hành thành tài sản sản phẩm dài hạn.',
    ],
    quote:
      'Chúng ta không đang bàn về một công cụ hỗ trợ. Chúng ta đang bàn về một platform có thể nâng vị thế Jaxtina.',
    stats: [
      { label: 'Vertical cốt lõi', value: '5' },
      { label: 'Planning effort', value: '52.56 MM' },
      { label: 'Timeline balanced', value: '3-4 tháng' },
    ],
  },
  {
    kicker: 'Market Problem',
    title: 'Thị trường không thiếu công cụ, nhưng thiếu một hệ thống vận hành học tập thực sự',
    lead:
      'Đa số trung tâm đào tạo đang vận hành bằng nhiều công cụ rời rạc, khiến trải nghiệm học tập và dữ liệu vận hành bị phân mảnh.',
    points: [
      'Website, chat nhóm, file tài liệu, form làm bài và bảng theo dõi đang sống tách rời nhau.',
      'Giáo viên mất thời gian cho giao bài, nhắc bài, chấm bài, phản hồi thủ công.',
      'Học vụ và quản lý thiếu dashboard kịp thời để biết lớp nào chậm, học viên nào rủi ro.',
    ],
    metricsTitle: 'Hệ quả trực tiếp',
    metrics: [
      { label: 'Trải nghiệm học viên', value: 'Rời rạc' },
      { label: 'Hiệu suất giáo viên', value: 'Giảm' },
      { label: 'Khả năng scale', value: 'Hạn chế' },
      { label: 'Dữ liệu quản trị', value: 'Thiếu đồng bộ' },
    ],
  },
  {
    kicker: 'Why Jaxtina',
    title: 'Jaxtina có lợi thế hiếm: hiểu sâu bài toán đào tạo tiếng Anh từ bên trong',
    lead:
      'Phần khó nhất của một LMS không phải là làm giao diện, mà là hiểu đúng hành vi học viên, giáo viên và vận hành thực tế.',
    points: [
      'Jaxtina hiểu mô hình lớp học thật, pain point thật, chương trình học thật.',
      'Jaxtina có thể chuẩn hóa kiến thức vận hành thành cấu trúc sản phẩm lặp lại được.',
      'Đó là nền tảng để build một LMS dùng thật trước khi nghĩ đến mở rộng thị trường.',
    ],
    quote:
      'Jaxtina không bắt đầu từ công nghệ rồi đi tìm bài toán. Jaxtina bắt đầu từ bài toán thật rồi biến nó thành sản phẩm.',
  },
  {
    kicker: 'Product Vision',
    title: 'Jaxtina LMS là hệ điều hành học tập cho mô hình đào tạo tiếng Anh',
    lead:
      'Tầm nhìn của sản phẩm là kết nối học tập, giảng dạy, vận hành và quản trị trên cùng một nền tảng.',
    metricsTitle: '3 lớp giá trị chiến lược',
    metrics: [
      { label: 'Nội bộ', value: 'Tối ưu vận hành' },
      { label: 'Người dùng', value: 'Nâng trải nghiệm' },
      { label: 'Chiến lược', value: 'Tạo asset sản phẩm' },
    ],
    points: [
      'Không dừng ở vai trò kho học liệu hoặc cổng admin.',
      'Là lớp hạ tầng để toàn bộ hoạt động đào tạo chạy trên cùng một logic dữ liệu.',
      'Giúp Jaxtina scale mà không phải tăng phụ thuộc vào cách làm thủ công.',
    ],
  },
  {
    kicker: 'Who Gets Value',
    title: 'Một nền tảng, nhiều lớp giá trị cho học viên, giáo viên và vận hành',
    lead:
      'Giá trị của Jaxtina LMS không đến từ một nhóm người dùng đơn lẻ, mà từ việc kết nối được tất cả các mắt xích của đào tạo.',
    metricsTitle: 'Giá trị theo stakeholder',
    metrics: [
      { label: 'Học viên', value: 'Học tập tập trung, tiến độ rõ ràng' },
      { label: 'Giáo viên', value: 'Giao/chấm bài nhanh hơn' },
      { label: 'Học vụ', value: 'Thấy backlog và rủi ro sớm' },
      { label: 'Quản lý', value: 'Có KPI để điều hành' },
    ],
    points: [
      'Học viên có nơi thống nhất để học, làm bài, nhận feedback và theo dõi tiến bộ.',
      'Giáo viên giảm thao tác lặp lại và có dữ liệu để quản lớp tốt hơn.',
      'Quản lý có dashboard để can thiệp thay vì chờ báo cáo thủ công.',
    ],
  },
  {
    kicker: 'Product Scope',
    title: 'Sản phẩm được cấu thành từ 5 vertical cốt lõi',
    lead:
      'Thay vì nhìn theo vài màn hình rời rạc, Jaxtina LMS đã được cấu trúc theo 5 khối sản phẩm có thể estimate, triển khai và mở rộng.',
    metricsTitle: '5 vertical chính',
    metrics: [
      { label: '1', value: 'Assignment & Assessment' },
      { label: '2', value: 'Course / Class / Lesson' },
      { label: '3', value: 'Learning Progress & Dashboard' },
      { label: '4', value: 'User / Role / Permission' },
      { label: '5', value: 'Notification / Integration / Platform' },
    ],
    points: [
      'Cấu trúc này phản ánh đúng bản chất platform thay vì chỉ phản ánh UI.',
      'Mỗi vertical đã được bóc xuống scope, modules, hybrid breakdown và estimate sơ bộ.',
      'Điều này giúp Jaxtina ra quyết định về scope, staffing và timeline rõ hơn.',
    ],
  },
  {
    kicker: 'Why Us',
    title: 'Jaxtina không cần chỉ một đội làm phần mềm, mà cần một đối tác biết build đúng product',
    lead:
      'Điểm khác biệt của chúng tôi không nằm ở việc nhận coding task, mà ở khả năng biến bài toán đào tạo thành cấu trúc sản phẩm có thể estimate, có thể triển khai và có thể scale.',
    points: [
      'Chúng tôi nhìn bài toán ở cấp product platform, không ở cấp danh sách màn hình.',
      'Chúng tôi đã bóc hệ thống thành vertical, module, hybrid breakdown, staffing và timeline.',
      'Chúng tôi giúp Jaxtina giảm rủi ro làm sai sản phẩm, sai scope và sai kỳ vọng timeline.',
    ],
    quote:
      'Giá trị khác biệt của chúng tôi là giúp Jaxtina build đúng một nền tảng có thể dùng thật cho nội bộ và có thể productize về sau.',
  },
  {
    kicker: 'Effort Overview',
    title: 'Đây là một sáng kiến sản phẩm nghiêm túc, không phải một mini project',
    lead:
      'Estimate hiện tại cho LMS core cho thấy đây là một bài toán sản phẩm có quy mô đáng kể, cần được nhìn bằng logic platform và phase rollout.',
    metricsTitle: 'Tổng effort hiện tại',
    metrics: [
      { label: 'Base effort', value: '914 MD' },
      { label: 'Base effort', value: '45.70 MM' },
      { label: 'Planning effort', value: '1,051 MD' },
      { label: 'Planning effort', value: '52.56 MM' },
    ],
    points: [
      'Con số planning đang dùng là base effort cộng overhead 15%.',
      'Backend là discipline nặng nhất với 344 MD, quyết định mạnh đến timeline.',
      'Nên nhìn dự án này như một investment vào product capability thay vì một chi phí IT đơn lẻ.',
    ],
  },
  {
    kicker: 'Delivery Shape',
    title: 'Timeline phụ thuộc trực tiếp vào staffing strategy',
    lead:
      'Cùng một scope, timeline có thể rất khác nhau tùy vào số lượng backend, frontend, QA và khả năng chạy song song giữa các vertical.',
    metricsTitle: 'Timeline tham chiếu',
    metrics: [
      { label: 'Lean team', value: '10-12 tháng' },
      { label: 'Balanced team', value: '8-10 tháng' },
      { label: 'Aggressive team', value: '6-8 tháng' },
    ],
    points: [
      'Kịch bản phù hợp nhất để pitch nội bộ hiện tại là balanced team.',
      'Timeline không nên được chốt tách rời khỏi staffing và phase.',
      'Nếu muốn nhanh hơn, phải chấp nhận tăng staffing hoặc giảm scope phase 1.',
    ],
  },
  {
    kicker: 'Phase Strategy',
    title: 'Phải đi theo phase để có giá trị sớm và giảm rủi ro',
    lead:
      'Cách đi đúng không phải build full scope một lần, mà ra được LMS Core MVP trước rồi mở rộng theo nhu cầu và khả năng vận hành thực tế.',
    metricsTitle: '3 phase đề xuất',
    metrics: [
      { label: 'Phase 1', value: 'LMS Core MVP' },
      { label: 'Phase 2', value: 'Operations & Reporting' },
      { label: 'Phase 3', value: 'Platform Expansion' },
    ],
    points: [
      'Phase 1 tập trung vào assignment core, course/class/lesson core, permission core, notification cơ bản và progress cơ bản.',
      'Phase 2 mở rộng dashboard nâng cao, alert, reporting và logging.',
      'Phase 3 mới tăng integration, notification đa kênh, governance và khả năng scale product.',
    ],
  },
  {
    kicker: 'Business Potential',
    title: 'Giá trị lớn nhất không chỉ là tối ưu nội bộ, mà là khả năng product hóa',
    lead:
      'Nếu nhìn Jaxtina LMS như một internal tool, ta chỉ thấy chi phí. Nếu nhìn nó như một product platform, ta thấy một tài sản có thể tạo doanh thu mới.',
    points: [
      'Ngắn hạn: tối ưu vận hành, chuẩn hóa đào tạo, tăng chất lượng trải nghiệm học viên.',
      'Trung hạn: mở rộng cho đối tác giáo dục, tăng giá trị hệ sinh thái Jaxtina.',
      'Dài hạn: nâng định vị Jaxtina từ đơn vị đào tạo sang đơn vị sở hữu nền tảng giáo dục.',
    ],
    quote:
      'Đây là lúc Jaxtina có thể chuyển từ tư duy làm phần mềm cho mình sang tư duy xây sản phẩm cho thị trường.',
  },
  {
    kicker: 'Decision Ask',
    title: 'Điều cần chốt hôm nay không phải từng màn hình, mà là hướng đi',
    lead:
      'Nếu nội bộ đồng thuận được về định vị sản phẩm, cách triển khai theo phase và baseline estimate, Jaxtina có thể chuyển ngay sang bước chốt MVP scope và staffing.',
    points: [
      'Có đồng ý định vị Jaxtina LMS là một platform product hay không.',
      'Có đồng ý triển khai theo chiến lược phase-based rollout hay không.',
      'Có đồng ý dùng estimate hiện tại làm baseline cho MVP scope, staffing plan và roadmap hay không.',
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
