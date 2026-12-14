
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Send, Building2, ShieldCheck, Phone, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import heroImage from '../assets/images/hero2.png';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/useAuth';

const messages = {
  fa: {
    emailTab: 'ورود با ایمیل', phoneTab: 'ورود با موبایل',
    phone: 'شماره موبایل', phoneHint: 'مثلاً 09123456789',
    sendCode: 'دریافت کد پیامکی', otp: 'کد تأیید',
    verify: 'تأیید کد و ورود', sent: 'کد تأیید ارسال شد.',
    invalidPhone: 'شماره موبایل معتبر وارد کنید.',
    invalidOtp: 'کد تأیید را وارد کنید.',
    noAccount: 'حساب کاربری ندارید؟',
    wrong: 'کد تأیید اشتباه یا منقضی شده است.',
    resend: 'ارسال مجدد کد', back: 'تغییر شماره',
    emailRequired: 'ایمیل و رمز عبور را وارد کنید.',
    phoneError: 'ارسال کد پیامکی ناموفق بود.',
    success: 'با موفقیت وارد شدید.',
    wait: 'لطفاً کمی صبر کنید.',
    missing: 'تنظیمات Supabase کامل نیست.'
  },
  en: {
    emailTab: 'Email login', phoneTab: 'Phone login',
    phone: 'Mobile number', phoneHint: 'e.g. 09123456789',
    sendCode: 'Send SMS code', otp: 'Verification code',
    verify: 'Verify and sign in', sent: 'Verification code sent.',
    invalidPhone: 'Enter a valid mobile number.',
    invalidOtp: 'Enter the verification code.',
    noAccount: "Don't have an account?",
    wrong: 'Invalid or expired verification code.',
    resend: 'Resend code', back: 'Change number',
    emailRequired: 'Enter your email and password.',
    phoneError: 'Could not send SMS code.',
    success: 'Signed in successfully.',
    wait: 'Please wait.',
    missing: 'Supabase settings are missing.'
  },
  ar: {
    emailTab: 'الدخول بالبريد', phoneTab: 'الدخول بالهاتف',
    phone: 'رقم الهاتف', phoneHint: 'مثال: 09123456789',
    sendCode: 'إرسال رمز التحقق', otp: 'رمز التحقق',
    verify: 'تأكيد الرمز والدخول', sent: 'تم إرسال رمز التحقق.',
    invalidPhone: 'أدخل رقم هاتف صحيحاً.',
    invalidOtp: 'أدخل رمز التحقق.',
    noAccount: 'ليس لديك حساب؟',
    wrong: 'رمز التحقق غير صحيح أو منتهي الصلاحية.',
    resend: 'إعادة إرسال الرمز', back: 'تغيير الرقم',
    emailRequired: 'أدخل البريد الإلكتروني وكلمة المرور.',
    phoneError: 'تعذر إرسال رمز التحقق.',
    success: 'تم تسجيل الدخول بنجاح.',
    wait: 'يرجى الانتظار.',
    missing: 'إعدادات Supabase غير مكتملة.'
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

export default function Login() {
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { refreshSession } = useAuth();
  const m = messages[language] || messages.fa;

  const [mode, setMode] = useState('email');
  const [form, setForm] = useState({ email: '', password: '' });
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const finishLogin = async () => {
    await refreshSession();
    toast.success(t('loginSuccess'));
    navigate('/dashboard', { replace: true });
  };

  const handleEmailLogin = async (event) => {
    event.preventDefault();

    if (!supabase) return toast.error(m.missing);
    if (!form.email.trim() || !form.password)
      return toast.error(m.emailRequired);

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: form.email.trim().toLowerCase(),
        password: form.password
      });

      if (error) throw error;
      await finishLogin();
    } catch (error) {
      toast.error(error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const sendPhoneCode = async () => {
    if (!supabase) return toast.error(m.missing);

    const normalized = normalizeIranPhone(phone);
    if (!normalized) return toast.error(m.invalidPhone);

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        phone: normalized,
        options: { shouldCreateUser: false }
      });

      if (error) throw error;

      setPhone(normalized);
      setOtpSent(true);
      toast.success(m.sent);
    } catch (error) {
      toast.error(error.message || m.phoneError);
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
      await finishLogin();
    } catch (error) {
      toast.error(error.message || m.wrong);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!supabase) return toast.error(m.missing);
    if (!form.email.trim())
      return toast.error(language === 'en'
        ? 'Enter your email first.'
        : language === 'ar'
          ? 'أدخل بريدك الإلكتروني أولاً.'
          : 'ابتدا ایمیلت را وارد کن.');

    setResetLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        form.email.trim().toLowerCase(),
        { redirectTo: `${window.location.origin}/reset-password` }
      );

      if (error) throw error;

      toast.success(language === 'en'
        ? 'If registered, a reset link has been sent.'
        : language === 'ar'
          ? 'إذا كان البريد مسجلاً، فسيتم إرسال رابط إعادة التعيين.'
          : 'لینک بازیابی رمز عبور ارسال شد.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setResetLoading(false);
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
          <p className="mt-2 text-slate-200">{t('signInTitle')}</p>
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

        {mode === 'email' ? (
          <form onSubmit={handleEmailLogin} className="space-y-6 px-10 py-10">
            <label className="block">
              <span className="mb-3 block font-bold text-white">{t('email')}</span>
              <span className="relative block">
                <Mail size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                <input
                  type="email"
                  dir="ltr"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-white outline-none placeholder:text-white/50"
                />
              </span>
            </label>

            <label className="block">
              <span className="mb-3 block font-bold text-white">{t('password')}</span>
              <span className="relative block">
                <Lock size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder={t('password')}
                  className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-white outline-none placeholder:text-white/50"
                />
              </span>
            </label>

            <div className="text-left">
              <button
                type="button"
                onClick={handlePasswordReset}
                disabled={resetLoading}
                className="text-sm font-bold text-amber-300"
              >
                {resetLoading ? t('sendingReset') : t('forgotPassword')}
              </button>
            </div>

            <button
              disabled={loading}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-amber-500 text-lg font-black text-white disabled:opacity-60"
            >
              {loading ? <ShieldCheck size={20} /> : <><Send size={20} />{t('loginButton')}</>}
            </button>
          </form>
        ) : (
          <form
            onSubmit={otpSent ? verifyPhoneCode : e => {
              e.preventDefault();
              sendPhoneCode();
            }}
            className="space-y-6 px-10 py-10"
          >
            {!otpSent ? (
              <label className="block">
                <span className="mb-3 block font-bold text-white">{m.phone}</span>
                <span className="relative block">
                  <Phone size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                  <input
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder={m.phoneHint}
                    className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-left text-white outline-none placeholder:text-white/50"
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
                  <span className="mb-3 block font-bold text-white">{m.otp}</span>
                  <span className="relative block">
                    <KeyRound size={20} className="absolute right-5 top-1/2 -translate-y-1/2 text-white/70" />
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      required
                      value={otp}
                      onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="h-14 w-full rounded-2xl border border-white/20 bg-white/10 pr-12 pl-4 text-center tracking-[8px] text-white outline-none"
                    />
                  </span>
                </label>
                <button type="button" onClick={() => {
                  setOtpSent(false);
                  setOtp('');
                }} className="text-sm font-bold text-amber-300">
                  {m.back}
                </button>
              </>
            )}

            <button
              disabled={loading}
              className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-amber-500 text-lg font-black text-white disabled:opacity-60"
            >
              {loading
                ? <ShieldCheck size={20} />
                : <><Send size={20} />{otpSent ? m.verify : m.sendCode}</>}
            </button>

            {otpSent && (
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
        )}

        <div className="border-t border-white/10 px-10 py-6 text-center text-white/80">
          {t('noAccount')}
          <Link to="/register" className="mr-2 font-bold text-amber-400">
            {t('registerLink')}
          </Link>
        </div>
      </div>
    </section>
  );
}
