import { getReciters } from '../../utils/requests';
import Link from 'next/link';
export default async function page() {
  const data = await getReciters();
  const reciters = data.reciters;
  return (
    <div className="container py-4">
      {reciters.map((reciter) => (
        <div
          key={reciter.id}
          className="mb-4 shadow-sm text-white rounded"
          style={{
            backgroundColor: '#0D1A11',
          }}
        >
          <div
            className="px-3 py-3 bg-primary text-white"
            style={{
              borderTopLeftRadius: '18px',
              borderTopRightRadius: '18px',
            }}
          >
            <h4 className="mb-0" style={{ fontFamily: 'Noto Naskh Arabic, serif' }}>
              {reciter.name}
            </h4>
          </div>

          <div className="card-body p-4">
            {reciter.moshaf.map((moshaf) => (
              <div
                key={moshaf.id}
                className="mb-3 p-3 rounded"
                style={{
                  backgroundColor: '#1a2a1e',
                }}
              >
                <h5
                  className="fw-bold mb-2 text-white"
                  style={{ fontFamily: 'Noto Naskh Arabic, serif' }}
                >
                  {moshaf.name}
                </h5>

                <p className="mb-1" style={{ color: '#cccccc' }}>
                  <strong style={{ color: '#ffffff' }}>عدد السور:</strong> {moshaf.surah_total}
                </p>

                <Link
                  href={moshaf.server}
                  className="btn w-100 mt-2 text-white rounded border-none"
                  target="_blank"
                  style={{
                    backgroundColor: '#198754',
                  }}
                >
                  فتح المجلد الصوتي
                </Link>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
