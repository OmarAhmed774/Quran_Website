import { getSurah } from '../../utils/requests';
import Link from 'next/link';
export default async function SurahList() {
  const data = await getSurah();
  const surahs = data?.suwar?.slice(0, 5) || [];

  return (
    <section className="container py-5">
      <h2
        className="fw-bold fs-4 mb-3 text-white"
        style={{ fontFamily: 'Noto Naskh Arabic, serif' }}
      >
        الفهرس (Index)
      </h2>

      <div className="row g-3">
        {surahs.map((surah) => {
          const typeText = surah.makkia === 1 ? 'مكية' : 'مدنية';
          return (
            <div className="col-md-4 col-lg-3" key={surah.id}>
              <div
                className="p-3 rounded shadow-sm h-100"
                style={{
                  backgroundColor: '#0D1A11',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                <h5 className="mt-2 text-white">{surah.name}</h5>

                <p className="m-0" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  عدد الآيات: {surah.end_page - surah.start_page + 1}
                </p>

                <p className="m-0" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  نوع السورة: {typeText}
                </p>
              </div>
            </div>
          );
        })}

        {/* زر استعراض السور */}
        <div className="col-12 text-center mt-4">
          <Link
            href="/suwar"
            className="px-3 py-1 fw-bold small text-decoration-none d-inline-block rounded "
            style={{
              color: 'rgba(255,255,255,0.85)',
              backgroundColor: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              transition: '0.25s',
            }}
          >
            استعرض جميع السور
          </Link>
        </div>
      </div>
    </section>
  );
}
