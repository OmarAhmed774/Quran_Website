'use client';
import Link from 'next/link';
import { useEffect } from 'react';

export function Header() {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);
  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm px-3 py-2 sticky-top"
      style={{ backgroundColor: '#0D1A11' }}
    >
      <div className="container">
        {/* Logo */}
        <div className="d-flex align-items-center gap-2">
          <div className="text-success fw-bold fs-4">▣</div>

          <h2 className="m-0 fs-5 fw-bold">
            <Link
              href="/"
              className="text-decoration-none text-white"
              style={{
                fontFamily: 'Noto Naskh Arabic',
              }}
            >
              القرآن الكريم
            </Link>
          </h2>
        </div>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2">
            {[
              { href: '/', label: 'الرئيسية' },
              { href: '/suwar', label: 'السور' },
              { href: '/radio', label: 'راديو' },
              { href: '/reciters', label: 'القرّاء' },
              { href: '/tafasir', label: 'التفسير' },
            ].map((item, i) => (
              <li key={i} className="nav-item">
                <Link
                  className="nav-link fw-500"
                  href={item.href}
                  style={{
                    color: 'rgba(255,255,255,0.8)',
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
