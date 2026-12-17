import BrandMark from './BrandMark';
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
          <BrandMark />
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
