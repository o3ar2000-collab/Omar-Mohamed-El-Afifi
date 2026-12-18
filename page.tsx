import Link from "next/link";
import { Atom, LayoutDashboard, Video, UploadCloud, BookOpen, ClipboardList, Settings, ShieldCheck } from "lucide-react";

export default function TeacherPage() {
  return <main className="min-h-screen bg-paper">
    <header className="flex items-center justify-between bg-navy px-5 py-4 text-white"><Link href="/" className="flex items-center gap-3"><Atom className="text-mint"/><b className="font-cairo">Chemistry Academy</b></Link><span className="text-sm text-slate-300">واجهة المدرس · معاينة</span></header>
    <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[250px_1fr]">
      <aside className="h-fit rounded-2xl bg-white p-4 shadow-sm"><p className="mb-4 px-3 text-xs font-bold text-slate-400">القائمة الرئيسية</p>{[[LayoutDashboard,"نظرة عامة"],[Video,"إدارة الفيديوهات"],[BookOpen,"المحتوى الدراسي"],[ClipboardList,"الواجبات والامتحانات"],[Settings,"الإعدادات"]].map(([Icon,label]: any)=><div key={label} className="mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-600 hover:bg-teal/5 hover:text-teal"><Icon size={18}/>{label}</div>)}</aside>
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h1 className="font-cairo text-2xl font-extrabold text-navy">لوحة تحكم المدرس</h1><p className="mt-1 text-sm text-slate-500">إدارة المحتوى والمحاضرات من مكان واحد.</p></div><span className="rounded-full bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800">معاينة غير متصلة بقاعدة بيانات</span></div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">{["إجمالي المحاضرات","المحاضرات المنشورة","المسودات"].map((x)=><div key={x} className="rounded-2xl border border-slate-200 bg-white p-5"><p className="text-sm text-slate-500">{x}</p><p className="mt-3 font-cairo text-3xl font-extrabold text-navy">—</p></div>)}</div>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-teal/10 text-teal"><UploadCloud/></span><div><h2 className="font-cairo text-lg font-bold text-navy">إضافة محاضرة جديدة</h2><p className="text-sm text-slate-500">أدوات الإدارة والرفع تظهر في حساب المدرس فقط.</p></div></div>
          <div className="mt-6 grid gap-4 md:grid-cols-2"><div className="rounded-2xl border-2 border-dashed border-teal/40 bg-teal/5 p-6"><UploadCloud className="text-teal"/><h3 className="mt-3 font-bold text-navy">رفع فيديو من الكمبيوتر</h3><p className="mt-2 text-sm leading-6 text-slate-500">رفع ملف الفيديو إلى خدمة البث بعد ربطها.</p><button disabled className="mt-4 rounded-xl bg-slate-200 px-4 py-2 text-sm font-bold text-slate-500">سيتم تفعيله في المرحلة الثالثة</button></div><div className="rounded-2xl border border-slate-200 p-6"><Video className="text-red-500"/><h3 className="mt-3 font-bold text-navy">إضافة رابط يوتيوب</h3><p className="mt-2 text-sm leading-6 text-slate-500">إضافة رابط فيديو وربطه بدرس ومحاضرة.</p><button disabled className="mt-4 rounded-xl bg-slate-200 px-4 py-2 text-sm font-bold text-slate-500">سيتم تفعيله في المرحلة الثالثة</button></div></div>
          <div className="mt-5 flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-xs leading-6 text-amber-900"><ShieldCheck size={17} className="mt-0.5 shrink-0"/> صفحة توضيحية لتصميم لوحة المدرس؛ الرفع الفعلي والصلاحيات الآمنة ستُنفّذ بعد إعداد الحسابات والخدمات الخلفية.</div>
        </div>
      </section>
    </div>
  </main>;
}
