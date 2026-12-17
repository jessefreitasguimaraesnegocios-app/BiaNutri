import AuthLayout from './AuthLayout';
import React, { useState } from 'react';
import { Smartphone, Loader2, ArrowRight, LogOut } from 'lucide-react';
import { setPhone as savePhone, checkPhoneAlreadyUsed, normalizePhone } from '../services/subscriptionService';
import { TRIAL_MINUTES, formatarDuracaoTeste } from '../constants/plans';

/** Aplica máscara BR: (XX) XXXXX-XXXX celular ou (XX) XXXX-XXXX fixo */
function formatPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) {
    return digits.length === 0 ? '' : digits.length === 1 ? `(${digits}` : `(${digits})`;
  }
  const ddd = digits.slice(0, 2);
  const rest = digits.slice(2);
  const isMobile = rest[0] === '9';
  if (isMobile) {
    if (rest.length <= 5) return `(${ddd}) ${rest}`;
    return `(${ddd}) ${rest.slice(0, 5)}-${rest.slice(5)}`;
  }
  if (rest.length <= 4) return `(${ddd}) ${rest}`;
  return `(${ddd}) ${rest.slice(0, 4)}-${rest.slice(4)}`;
}

interface PhoneModalProps {
  isOpen: boolean;
  userId: string;
  lang: 'pt' | 'en';
  onSuccess: () => void;
  onBackToLogin?: () => void;
}

const getTexts = (trialMinutes: number) => ({
  pt: {
    title: 'Quase lá!',
    subtitle: `Informe seu telefone para iniciar o teste de ${formatarDuracaoTeste(trialMinutes, 'pt')}.`,
    placeholder: '(31) 99999-9999',
    label: 'Telefone (com DDD)',
    button: 'Continuar',
    backToLogin: 'Voltar ao login',
    errorInvalid: 'Digite um telefone válido com DDD.',
    errorAlreadyUsed: 'Este número já utilizou o período de teste em outra conta.',
    errorGeneric: 'Não foi possível salvar. Tente novamente.',
  },
  en: {
    title: 'Almost there!',
    subtitle: `Enter your phone number to start your ${formatarDuracaoTeste(trialMinutes, 'en')} free trial.`,
    placeholder: '(31) 99999-9999',
    label: 'Phone (with area code)',
    button: 'Continue',
    backToLogin: 'Back to login',
    errorInvalid: 'Enter a valid phone number with area code.',
    errorAlreadyUsed: 'This number has already used the free trial.',
    errorGeneric: 'Could not save. Please try again.',
  },
});

const PhoneModal: React.FC<PhoneModalProps> = ({
  isOpen,
  userId,
  lang,
  onSuccess,
  onBackToLogin,
}) => {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const texts = getTexts(TRIAL_MINUTES);

  if (!isOpen) return null;

  const t = texts[lang];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const normalized = normalizePhone(phone);
    if (normalized.length < 10) {
      setError(t.errorInvalid);
      return;
    }
    setLoading(true);
    try {
      const alreadyUsed = await checkPhoneAlreadyUsed(phone, userId);
      if (alreadyUsed) {
        setError(t.errorAlreadyUsed);
        setLoading(false);
        return;
      }
      const { error: saveError } = await savePhone(userId, phone);
      if (saveError) {
        setError(saveError === 'phone_required' ? t.errorInvalid : t.errorGeneric);
        setLoading(false);
        return;
      }
      onSuccess();
    } catch {
      setError(t.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout lang={lang} className="bn-phone">
      <h2>{t.title}</h2>
      <p>{t.subtitle}</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="trial-phone">{t.label}</label>
        <div className="bn-phone-field">
          <Smartphone size={20} aria-hidden="true" />
          <input
            id="trial-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            value={phone}
            disabled={loading}
            aria-invalid={!!error}
            aria-describedby={error ? 'phone-error' : undefined}
            onChange={(e) => {
              setPhone(formatPhoneMask(e.target.value));
              setError(null);
            }}
            placeholder={t.placeholder}
          />
        </div>
        {error && <p id="phone-error" role="alert">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              {lang === 'pt' ? 'Salvando...' : 'Saving...'}
            </>
          ) : (
            <>
              {t.button}
              <ArrowRight size={18} />
            </>
          )}
        </button>
        {onBackToLogin && (
          <button type="button" className="bn-action" disabled={loading} onClick={onBackToLogin}>
            <LogOut size={18} />
            {t.backToLogin}
          </button>
        )}
      </form>
    </AuthLayout>
  );
};

export default PhoneModal;
