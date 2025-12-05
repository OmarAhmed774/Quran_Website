import Link from 'next/link';
export default function Hero() {
  return (
    <section className="hero-bg d-flex flex-column justify-content-center align-items-center py-5 text-white">
      <div className="container text-center py-5">
        <h1 className="fw-bold display-5" style={{ fontFamily: 'Noto Naskh Arabic, serif' }}>
          القرآن الكريم
        </h1>
        <p className="fs-6 opacity-75">بوابة هادئة وبسيطة لتصفح واستماع القرآن الكريم</p>
        <Link href={'/suwar'} className="btn btn-success btn-lg px-4 mt-3">
          استعرض السور
        </Link>
      </div>
    </section>
  );
}
