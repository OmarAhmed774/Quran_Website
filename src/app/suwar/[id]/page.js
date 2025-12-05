import { getTadabor } from '../../../utils/requests';
import Link from 'next/link';
import Image from 'next/image';

export default async function Page({ params }) {
  const { id } = await params;
  const data = await getTadabor(id);
  const tadabors = data?.tadabor?.[id] || [];

  if (!tadabors.length) {
    return (
      <section className="container py-5 text-center">
        <h3 className="fw-bold" style={{ fontFamily: 'Noto Naskh Arabic, serif' }}>
          لا توجد تدبرات لهذه السورة
        </h3>
      </section>
    );
  }

  return (
    <section className="container py-5">
      <h2
        className="fw-bold text-center mb-5 text-white fs-3"
        style={{
          fontFamily: 'Noto Naskh Arabic, serif',
        }}
      >
        تدبر سورة {tadabors[0].sora_name}
      </h2>

      <div className="row g-4">
        {tadabors.map((item) => (
          <div key={item.id} className="col-12 col-md-10 mx-auto">
            <div
              className="rounded shadow-sm h-100 text-white "
              style={{
                maxWidth: '900px',
                margin: '0 auto',
                backgroundColor: '#0D1A11',
              }}
            >
              {/* الصورة */}
              {item.image_url && (
                <div className="position-relative w-100 mb-3" style={{ height: '260px' }}>
                  <Image
                    src={item.image_url}
                    alt={item.title}
                    className="rounded"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}

              {/* العنوان */}
              <h4
                className="fw-bold mb-3 text-center"
                style={{
                  fontFamily: 'Noto Naskh Arabic, serif',
                  color: '#ffffff',
                }}
              >
                {item.title}
              </h4>

              {/* معلومات */}
              <p className="fs-5">
                <span className="fw-semibold text-light">السورة:</span> {item.sora_name}
              </p>
              <p className="fs-5">
                <span className="fw-semibold text-light">المقرئ:</span>{' '}
                {item.reciter_name || 'غير محدد'}
              </p>

              {/* الفيديو */}
              {item.video_url && (
                <div className="w-100 mb-3" style={{ height: '220px' }}>
                  <video
                    controls
                    className="w-100 h-100 rounded"
                    style={{
                      objectFit: 'cover',
                    }}
                  >
                    <source src={item.video_url} type="video/mp4" />
                  </video>
                </div>
              )}

              {/* الصوت */}
              {item.audio_url && (
                <audio controls className="w-100 mb-3" style={{ backgroundColor: '#1f2b22' }}>
                  <source src={item.audio_url} type="audio/mpeg" />
                </audio>
              )}

              {/* زر المشاركة */}
              {item.share_url && (
                <Link
                  href={item.share_url}
                  target="_blank"
                  className="btn w-100 mt-2 bg-primary text-white border-none"
                >
                  مشاركة التدبر ↗
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
