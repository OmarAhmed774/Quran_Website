import React from 'react';
import Link from 'next/link';
import { getSurah } from '../../utils/requests';

export default async function Page() {
  const data = await getSurah();
  const surahs = data?.suwar || [];

  return (
    <section className="container py-5">
      <div className="row g-3">
        {surahs.map((surah) => {
          const typeText = surah.makkia === 1 ? 'مكية' : 'مدنية';
          const typeColor = surah.makkia === 1 ? 'bg-success' : 'bg-primary';

          return (
            <div className="col-4" key={surah.id}>
              <div className="p-4 rounded shadow-sm h-100" style={{ backgroundColor: '#0D1A11' }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  {/* عنوان السورة */}
                  <h5
                    className="fw-bold m-0 text-white fs-4"
                    style={{
                      fontFamily: 'Noto Naskh Arabic, serif',
                    }}
                  >
                    {surah.name}
                  </h5>

                  {/* نوع السورة Badge */}
                  <span
                    className={`badge text-white px-3 py-2`}
                    style={{
                      backgroundColor: typeColor || '#28a745',
                    }}
                  >
                    {typeText}
                  </span>
                </div>

                {/* معلومات الصفحات */}
                <div className="d-flex justify-content-between text-light mb-3">
                  <p className="mb-0">
                    <span className="fw-semibold">البداية:</span> {surah.start_page}
                  </p>
                  <p className="mb-0">
                    <span className="fw-semibold">النهاية:</span> {surah.end_page}
                  </p>
                </div>

                {/* زر التدبر */}
                <div className="d-flex justify-content-center mt-3">
                  <Link href={`/suwar/${surah.id}`} className="text-decoration-none">
                    <span className="px-3 py-1 rounded text-white fw-semibold fs-6 cursor-pointer d-inline-block bg-primary">
                      تدبر
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
