import { useEffect, useState } from "react";
import { Save } from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { supabase } from "../lib/supabase";

function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({ full_name: "", bio: "" });
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!user || !supabase) return;
    let active = true;
    supabase.from("profiles").select("full_name,bio").eq("id", user.id).maybeSingle().then(({ data, error }) => {
      if (!active) return;
      if (error) { console.error(error); return; }
      setProfile({ full_name: data?.full_name || user.user_metadata?.full_name || "", bio: data?.bio || "" });
    });
    return () => { active = false; };
  }, [user]);
  const save = async (event) => {
    event.preventDefault();
    if (!user || !supabase) return toast.error("ابتدا وارد حساب کاربری شوید.");
    setLoading(true);
    const { error } = await supabase.from("profiles").upsert({ id: user.id, full_name: profile.full_name.trim(), bio: profile.bio, updated_at: new Date().toISOString() });
    setLoading(false);
    if (error) return toast.error(`ذخیره پروفایل ناموفق بود: ${error.message}`);
    toast.success("اطلاعات پروفایل ذخیره شد.");
  };
  return <form onSubmit={save} className="rounded-3xl bg-white p-8 shadow-xl md:p-10">
    <h1 className="mb-10 text-3xl font-black">پروفایل من</h1>
    <div className="mb-10 flex flex-col items-center"><div className="flex h-32 w-32 items-center justify-center rounded-full bg-amber-500 text-5xl font-black text-white">{(profile.full_name || user?.email || "E").slice(0,1).toUpperCase()}</div><p className="mt-4 text-slate-500" dir="ltr">{user?.email}</p></div>
    <div className="grid gap-6"><label className="block"><span className="mb-2 block font-bold">نام و نام خانوادگی</span><input value={profile.full_name} onChange={e=>setProfile({...profile,full_name:e.target.value})} className="w-full rounded-2xl border p-4" maxLength={100}/></label><label className="block"><span className="mb-2 block font-bold">درباره من</span><textarea rows={5} value={profile.bio} onChange={e=>setProfile({...profile,bio:e.target.value})} className="w-full rounded-2xl border p-4" maxLength={1000}/></label></div>
    <button disabled={loading} className="mt-8 flex items-center gap-3 rounded-2xl bg-amber-500 px-8 py-4 font-bold text-white disabled:opacity-60"><Save size={20}/>{loading ? "در حال ذخیره..." : "ذخیره اطلاعات"}</button>
  </form>;
}
export default Profile;
