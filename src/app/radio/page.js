import { getRadios } from '../../utils/requests';
export default async function page() {
  const data = await getRadios();
  const radios = data.radios || [];
  return (
    <div className="container my-5">
      <h1
        className="text-center mb-5 fw-bold text-white"
        style={{ fontFamily: 'Noto Naskh Arabic, serif' }}
      >
        إذاعات القرآن
      </h1>

      <div className="row g-4">
        {radios.map((radio) => (
          <div key={radio.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div
              className="h-100 text-white p-4 rounded "
              style={{
                backgroundColor: '#0D1A11',
              }}
            >
              <h5
                className="text-center mb-3 text-white "
                style={{ fontFamily: 'Noto Naskh Arabic, serif' }}
              >
                {radio.name}
              </h5>

              <audio controls className="w-100 rounded outline-none p-2">
                <source src={radio.url} type="audio/mpeg" />
                متصفحك لا يدعم تشغيل الراديو.
              </audio>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
