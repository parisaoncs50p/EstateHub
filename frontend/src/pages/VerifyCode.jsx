import { Link } from 'react-router-dom';
export default function VerifyCode() {
  return <section className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-6 text-center"><h1 className="text-3xl font-black">روش ورود تغییر کرده است</h1><p className="text-slate-600">در EstateHub ورود با ایمیل و رمز عبور انجام می‌شود؛ دیگر نیازی به کد پیامکی نیست.</p><Link to="/login" className="rounded-xl bg-amber-500 px-6 py-3 font-bold text-white">رفتن به صفحه ورود</Link></section>;
}
