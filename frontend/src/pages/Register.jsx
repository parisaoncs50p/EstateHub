
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Send, Building2, Phone, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import heroImage from '../assets/images/hero2.png';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/useAuth';

const text = {
  fa: {
    emailTab: 'ثبت‌نام با ایمیل', phoneTab: 'ثبت‌نام با موبایل',
    phone: 'شماره موبایل', phoneHint: '09123456789',
    send: 'دریافت کد پیامکی', otp: 'کد تأیید',
    verify: 'تأیید کد و ساخت حساب', sent: 'کد ارسال شد.',
    invalidPhone: 'شماره موبایل معتبر وارد کنید.',
    invalidOtp: 'کد تأیید را وارد کنید.',
    nameRequired: 'نام خود را وارد کنید.',
    success: 'حساب شما ساخته شد.',
    emailSent: 'لینک تأیید به ایمیل شما ارسال شد.',
    mismatch: 'شماره یا کد تأیید معتبر نیست.',
    back: 'تغییر شماره', resend: 'ارسال مجدد کد',
    passwordShort: 'رمز عبور باید حداقل ۸ کاراکتر باشد.',
    passwordMismatch: 'تکرار رمز عبور مطابقت ندارد.',
    emailRequired: 'ایمیل را وارد کنید.'
  },
  en: {
    emailTab: 'Register with email', phoneTab: 'Register with phone',
    phone: 'Mobile number', phoneHint: '09123456789',
    send: 'Send SMS code', otp: 'Verification code',
    verify: 'Verify and create account', sent: 'Code sent.',
    invalidPhone: 'Enter a valid mobile number.',
    invalidOtp: 'Enter the verification code.',
    nameRequired: 'Enter your name.',
    success: 'Your account has been created.',
    emailSent: 'Confirmation link sent to your email.',
    mismatch: 'Invalid phone number or verification code.',
    back: 'Change number', resend: 'Resend code',
    passwordShort: 'Password must be at least 8 characters.',
    passwordMismatch: 'Passwords do not match.',
    emailRequired: 'Enter your email.'
  },
  ar: {
    emailTab: 'التسجيل بالبريد', phoneTab: 'التسجيل بالهاتف',
    phone: 'رقم الهاتف', phoneHint: '09123456789',
    send: 'إرسال رمز التحقق', otp: 'رمز التحقق',
    verify: 'تأكيد الرمز وإنشاء الحساب', sent: 'تم إرسال الرمز.',
    invalidPhone: 'أدخل رقم هاتف صحيحاً.',
    invalidOtp: 'أدخل رمز التحقق.',
    nameRequired: 'أدخل اسمك.',
    success: 'تم إنشاء حسابك.',
    emailSent: 'تم إرسال رابط التأكيد إلى بريدك.',
    mismatch: 'رقم الهاتف أو رمز التحقق غير صحيح.',
    back: 'تغيير الرقم', resend: 'إعادة إرسال الرمز',
    passwordShort: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.',
    passwordMismatch: 'كلمتا المرور غير متطابقتين.',
    emailRequired: 'أدخل بريدك الإلكتروني.'
  }
};

function normalizeIranPhone(value) {
  let number = value.replace(/[\s\-()]/g, '');
  if (number.startsWith('+98')) number = '0' + number.slice(3);
  else if (number.startsWith('0098')) number = '0' + number.slice(4);
  else if (number.startsWith('98')) number = '0' + number.slice(2);

  if (/^9\d{9}$/.test(number)) number = '0' + number;
  if (!/^09\d{9}$/.test(number)) return null;

  return '+98' + number.slice(1);
}

export default function Register() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { refreshSession } = useAuth();
  const m = text[language] || text.fa;

  const [mode, setMode] = useState('email');
  const [form, setForm] = useState({
    name: '', email: '', password: '', confirmPassword: ''
  });
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailRegister = async (event) => {
    event.preventDefault();

    if (!supabase) return toast.error('Supabase settings are missing.');
    if (!form.name.trim()) return toast.error(m.nameRequired);
    if (!form.email.trim()) return toast.error(m.emailRequired);
    if (form.password.length < 8) return toast.error(m.passwordShort);
    if (form.password !== form.confirmPassword)
      return toast.error(m.passwordMismatch);

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signUp({
        email: form.email.trim().toLowerCase(),
        password: form.password,
        options: {
          data: { full_name: form.name.trim() },
          emailRedirectTo: `${window.location.origin}/login`
        }
      });

      if (error) throw error;

      if (data.session) {
        await refreshSession();
        toast.success(m.success);
        navigate('/dashboard', { replace: true });
      } else {
        toast.success(m.emailSent);
        navigate('/login', { replace: true });
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const sendPhoneCode = async () => {
    if (!supabase) return toast.error('Supabase settings are missing.');
    if (!form.name.trim()) return toast.error(m.nameRequired);

    const normalized = normalizeIranPhone(phone);
    if (!normalized) return toast.error(m.invalidPhone);

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: normalized,
        options: {
          shouldCreateUser: true,
          data: { full_name: form.name.trim() }
        }
      });

      if (error) throw error;

      setPhone(normalized);
      setOtpSent(true);
      toast.success(m.sent);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyPhoneCode = async (event) => {
    event.preventDefault();
    if (!otp.trim()) return toast.error(m.invalidOtp);

    setLoading(true);
    try {
      const normalized = normalizeIranPhone(phone);

      const { error } = await supabase.auth.verifyOtp({
        phone: normalized,
        token: otp.trim(),
        type: 'sms'
      });

      if (error) throw error;

      await refreshSession();
      toast.success(m.success);
      navigate('/dashboard', { replace: true });
    } catch (error) {
      toast.error(error.message || m.mismatch);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      dir={language === 'en' ? 'ltr' : 'rtl'}
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-6 py-24"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-slate-950/75" />

      <div className="relative z-10 w-full max-w-md rounded-[64px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-2xl">
        <div className="flex flex-col items-center px-10 pt-12">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-500">
            <Building2 size={42} className="text-white" />
          </div>
          <h1 className="mt-6 text-4xl font-black text-white">EstateHub</h1>
          <p className="mt-2 text-slate-200">{t('signUpTitle')}</p>
        </div>

        <div className="mx-10 mt-8 grid grid-cols-2 gap-2 rounded-xl bg-black/20 p-1">
          <button
            type="button"
            onClick={() => setMode('email')}
            className={`rounded-lg py-3 text-sm font-bold ${mode === 'email' ? 'bg-amber-500 text-white' : 'text-white'}`}
          >
            {m.emailTab}
          </button>
          <button
            type="button"
            onClick={() => setMode('phone')}
            className={`rounded-lg py-3 text-sm font-bold ${mode === 'phone' ? 'bg-amber-500 text-white' : 'text-white'}`}
          >
            {m.phoneTab}
          </button>
        </div>

        <form
          onSubmit={mode === 'email'
            ? handleEmailRegister
            : otpSent
              ? verifyPhoneCode
              : e => {
                  e.preventDefault();
                  sendPhoneCode();
                }}
          className="space-y-5 px-10 py-10"
        >
          <label className="block">
            <span className="mb-2 block font-bold text-white">{t('fullName')}</span>
            <span className="relative block">
              <User size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
              <input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-white outline-none"
                placeholder={t('namePlaceholder')}
              />
            </span>
          </label>

          {mode === 'email' ? (
            <>
              <label className="block">
                <span className="mb-2 block font-bold text-white">{t('email')}</span>
                <span className="relative block">
                  <Mail size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                  <input
                    required
                    type="email"
                    dir="ltr"
                    autoComplete="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-white outline-none"
                    placeholder="name@example.com"
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block font-bold text-white">{t('password')} (8+)</span>
                <span className="relative block">
                  <Lock size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                  <input
                    required
                    type="password"
                    minLength={8}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={e => setForm({ ...form, password: e.target.value })}
                    className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-white outline-none"
                    placeholder={t('password')}
                  />
                </span>
              </label>

              <label className="block">
                <span className="mb-2 block font-bold text-white">{t('confirmPassword')}</span>
                <input
                  required
                  type="password"
                  minLength={8}
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={e => setForm({ ...form, confirmPassword: e.target.value })}
                  className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 px-4 text-white outline-none"
                  placeholder={t('confirmPassword')}
                />
              </label>
            </>
          ) : (
            <>
              {!otpSent ? (
                <label className="block">
                  <span className="mb-2 block font-bold text-white">{m.phone}</span>
                  <span className="relative block">
                    <Phone size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                    <input
                      required
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder={m.phoneHint}
                      className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-left text-white outline-none"
                    />
                  </span>
                </label>
              ) : (
                <>
                  <div className="text-center text-white">
                    {m.sent}
                    <p dir="ltr" className="mt-2 font-bold">{phone}</p>
                  </div>
                  <label className="block">
                    <span className="mb-2 block font-bold text-white">{m.otp}</span>
                    <span className="relative block">
                      <KeyRound size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                      <input
                        required
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        value={otp}
                        onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                        placeholder="123456"
                        className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-center tracking-[8px] text-white outline-none"
                      />
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setOtpSent(false);
                      setOtp('');
                    }}
                    className="text-sm font-bold text-amber-300"
                  >
                    {m.back}
                  </button>
                </>
              )}
            </>
          )}

          <button
            disabled={loading}
            className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-amber-500 text-lg font-black text-white disabled:opacity-60"
          >
            {loading
              ? t('signingUp')
              : <><Send size={20} />{mode === 'email'
                  ? t('submitRegister')
                  : otpSent ? m.verify : m.send}</>}
          </button>

          {mode === 'phone' && otpSent && (
            <button
              type="button"
              disabled={loading}
              onClick={sendPhoneCode}
              className="w-full text-sm font-bold text-amber-300"
            >
              {m.resend}
            </button>
          )}
        </form>

        <div className="border-t border-white/10 px-10 py-6 text-center text-white/80">
          {t('alreadyAccount')}
          <Link to="/login" className="mr-2 font-bold text-amber-400">
            {t('loginLink')}
          </Link>
        </div>
      </div>
    </section>
  );
}
