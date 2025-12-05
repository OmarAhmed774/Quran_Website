export default function Features() {
  const items = [
    { icon: '▶', title: 'الاستماع', text: 'استمع إلى تلاوات جميلة لمجموعة من القراء.' },
    { icon: '📖', title: 'التفسير', text: 'اطّلع على تفاسير مفصلة لآيات السور.' },
    { icon: '🔍', title: 'البحث', text: 'ابحث بسهولة عن أي آية أو كلمة في القرآن.' },
  ];

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-2 fs-3 text-success">مزايا الموقع</h2>
      <p className="mb-4" style={{ color: 'rgba(255,255,255,0.65)' }}>
        وظائف مصممة لتسهيل المذاكرة والتدبر.
      </p>

      <div className="row g-4">
        {items.map((it, i) => (
          <div className="col-md-4" key={i}>
            <div
              className="p-4 rounded shadow-sm h-100 hover-card"
              style={{
                backgroundColor: '#0D1A11',
                border: '1px solid rgba(255,255,255,0.06)',
                transition: '0.3s',
              }}
            >
              <div className="fs-1 mb-2" style={{ color: '#15c47a' }}>
                {it.icon}
              </div>

              <h5 className="fw-bold text-white">{it.title}</h5>

              <p className="text-light opacity-75">{it.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
