import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Lock, Save } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useLanguage } from "../context/LanguageContext";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const copy = {
    fa: { title: "تعیین رمز عبور جدید", password: "رمز عبور جدید", confirm: "تکرار رمز عبور", submit: "ذخیره رمز عبور", mismatch: "رمزهای عبور یکسان نیستند.", short: "رمز عبور باید حداقل ۸ کاراکتر باشد.", success: "رمز عبور با موفقیت تغییر کرد.", missing: "لینک بازیابی معتبر نیست یا منقضی شده است.", back: "بازگشت به ورود" },
    en: { title: "Set a new password", password: "New password", confirm: "Confirm password", submit: "Save password", mismatch: "Passwords do not match.", short: "Password must be at least 8 characters.", success: "Your password has been updated.", missing: "This recovery link is invalid or has expired.", back: "Back to sign in" },
    ar: { title: "تعيين كلمة مرور جديدة", password: "كلمة المرور الجديدة", confirm: "تأكيد كلمة المرور", submit: "حفظ كلمة المرور", mismatch: "كلمتا المرور غير متطابقتين.", short: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.", success: "تم تحديث كلمة المرور.", missing: "رابط الاستعادة غير صالح أو منتهي الصلاحية.", back: "العودة إلى تسجيل الدخول" },
  }[language];
  const submit = async (event) => {
    event.preventDefault();
    if (!supabase) return toast.error(copy.missing);
    if (password.length < 8) return toast.error(copy.short);
    if (password !== confirm) return toast.error(copy.mismatch);
    setLoading(true);
    const { data: { user } = {} } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return toast.error(copy.missing); }
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success(copy.success);
    navigate("/dashboard", { replace: true });
  };
  return <main className="flex min-h-[75vh] items-center justify-center bg-slate-100 px-5 py-20">
    <form onSubmit={submit} className="w-full max-w-md space-y-5 rounded-3xl bg-white p-8 shadow-xl">
      <h1 className="text-center text-2xl font-black text-slate-900">{copy.title}</h1>
      <label className="block"><span className="mb-2 block font-bold">{copy.password}</span><span className="relative block"><Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><input required minLength={8} type="password" autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 pr-11 pl-4 outline-none focus:border-amber-500" /></span></label>
      <label className="block"><span className="mb-2 block font-bold">{copy.confirm}</span><input required minLength={8} type="password" autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 px-4 outline-none focus:border-amber-500" /></label>
      <button disabled={loading} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 font-bold text-white disabled:opacity-60"><Save size={18}/>{copy.submit}</button>
      <Link to="/login" className="block text-center text-sm font-bold text-slate-500">{copy.back}</Link>
    </form>
  </main>;
}
