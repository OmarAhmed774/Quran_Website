import { getTafasir } from '../../utils/requests';
import Link from 'next/link';
export default async function Page() {
  const data = await getTafasir();
  const tafasir = data?.tafasir || [];
  const soar = tafasir?.soar || [];

  return (
    <section className="container py-5">
      {/* عنوان التفسير */}
      <h2
        className="fw-bold mb-4 text-center text-white"
        style={{
          fontFamily: 'Noto Naskh Arabic, serif',
          fontSize: '1.8rem',
        }}
      >
        {tafasir.name}
      </h2>

      <div className="row g-4">
        {soar.map((item) => (
          <div className="col-md-6 col-lg-4" key={item.id}>
            <div
              className="p-4 h-100 text-white rounded-4"
              style={{
                backgroundColor: '#0D1A11',
              }}
            >
              {/* رأس الكارت */}
              <div className="d-flex align-items-center mb-3">
                {/* أيقونة تشغيل */}
                <div
                  className="me-3 d-flex justify-content-center align-items-center fw-bold fs-4"
                  style={{
                    width: '50px',
                    height: '50px',
                  }}
                >
                  ▶
                </div>

                {/* اسم السورة */}
                <h5
                  className="fw-bold m-0"
                  style={{ fontFamily: 'Noto Naskh Arabic, serif', color: '#ffffff' }}
                >
                  {item.name}
                </h5>
              </div>

              {/* مشغل الصوت */}
              <div className="mt-3 p-2">
                <audio controls className="w-100 rounded">
                  <source src={item.url} type="audio/mpeg" />
                  متصفحك لا يدعم تشغيل الصوت.
                </audio>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
