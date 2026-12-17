import React from 'react';
import './LoginModal.css';

interface AuthLayoutProps {
  lang: 'pt' | 'en';
  className?: string;
  children: React.ReactNode;
}

export default function AuthLayout({ lang, className = '', children }: AuthLayoutProps) {
  return (
    <main className="bn-login">
      <div className={`bn-layout ${className}`}>
        <header className="bn-brand">
          <svg width="64" height="52" viewBox="0 0 64 52" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
            <path d="M32 47C11 32 25 13 32 3c8 11 19 29 0 44ZM32 46V19"/>
            <path d="M32 47C13 47 5 34 3 18c8 2 14 6 18 11M32 47c19 0 27-13 29-29-8 2-14 6-18 11M13 30l19 17 19-17"/>
          </svg>
          <h1>Bia<i>Nutri</i></h1>
          <p>{lang === 'pt' ? 'Nutrição personalizada' : 'Personalized nutrition'}</p>
        </header>
        <div className="bn-art" aria-hidden="true" />
        <section className="bn-access">
          {children}
        </section>
      </div>
    </main>
  );
}
