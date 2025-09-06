import React, { useMemo, useState } from 'react';
import PageLayout from '@/components/PageLayout';
import PageSEO from '@/seo/PageSEO';
import { createLead } from '@/lib/leads';

const PHONE_INTL = import.meta.env.VITE_PRIMARY_PHONE_INTL || '966503481630';
const DEFAULT_TEXT = import.meta.env.VITE_WHATSAPP_TEXT_AR || 'أبغى عرض%20شاشات%20تفاعلية';
const RAW_SERVICES = (import.meta.env.VITE_SERVICES_AR as string | undefined)?.split(',').map(s => s.trim()).filter(Boolean)
  || ['شاشة 55','توتيم','طاولة تفاعلية','فيديو وول','OLED شفاف','هولوجرام','أخرى'];

export default function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(RAW_SERVICES[0] || '');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const waHref = useMemo(() => {
    const extra = `${name ? ' — ' + name : ''}${phone ? ' — ' + phone : ''}`;
    return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(decodeURIComponent(DEFAULT_TEXT))}${encodeURIComponent(extra)}`;
  }, [name, phone]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    if (!name || name.trim().length < 2) return setErr('الاسم مطلوب.');
    if (!phone || phone.replace(/\D/g,'').length < 8) return setErr('رقم الجوال غير صحيح.');
    setLoading(true);
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const res = await createLead({ name, phone, company, email, service, message, source: 'contact', ua });
    setLoading(false);
    if (!res.ok) return setErr(res.error || 'تعذر الإرسال، حاول لاحقاً.');
    setDone(true);
  }

  return (
    <PageLayout>
      <PageSEO
        path="/contact"
        title="تواصل | أعمال الشاهين"
        description="تواصل معنا لطلب عرض سعر أو دعم فني — واتساب 0503481630 — اتصال 0558203077."
        lang="ar"
        altPathForHreflang="/en/contact"
        breadcrumbs={[
          { name: "الرئيسية", url: "https://screen.shaheenn.online/" },
          { name: "تواصل", url: "https://screen.shaheenn.online/contact" }
        ]}
      />
      <div className="max-w-3xl mx-auto py-10 px-4">
        {!done ? (
          <form onSubmit={onSubmit} className="space-y-4 bg-card/40 p-6 rounded-xl border border-border">
            <h1 className="text-2xl font-bold mb-2">تواصل معنا</h1>
            {err && <div className="text-sm text-red-400">{err}</div>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="text-sm">الاسم*</span>
                <input dir="rtl" className="bg-background border border-border rounded-lg px-3 py-2" value={name} onChange={e=>setName(e.target.value)} required />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-sm">الجوال*</span>
                <input inputMode="tel" className="bg-background border border-border rounded-lg px-3 py-2" value={phone} onChange={e=>setPhone(e.target.value)} required />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-sm">الشركة</span>
                <input className="bg-background border border-border rounded-lg px-3 py-2" value={company} onChange={e=>setCompany(e.target.value)} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-sm">الإيميل</span>
                <input type="email" className="bg-background border border-border rounded-lg px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
              </label>
              <label className="flex flex-col gap-1 md:col-span-2">
                <span className="text-sm">الخدمة المطلوبة</span>
                <select className="bg-background border border-border rounded-lg px-3 py-2" value={service} onChange={e=>setService(e.target.value)}>
                  {RAW_SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1 md:col-span-2">
                <span className="text-sm">تفاصيل إضافية</span>
                <textarea className="bg-background border border-border rounded-lg px-3 py-2 min-h-[120px]" value={message} onChange={e=>setMessage(e.target.value)} />
              </label>
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={loading} className="px-4 py-2 rounded-lg bg-primary text-background disabled:opacity-60">
                {loading ? 'جارٍ الإرسال…' : 'إرسال'}
              </button>
              <a href={waHref} target="_blank" className="px-4 py-2 rounded-lg border border-border">تواصل واتساب</a>
            </div>
          </form>
        ) : (
          <div className="bg-card/40 p-8 rounded-xl border border-border text-center space-y-4">
            <h2 className="text-xl font-semibold">تم استلام طلبك 🎉</h2>
            <p className="opacity-80">تواصل فريق أعمال الشاهين معك قريباً.</p>
            <div className="flex justify-center gap-3">
              <a href={waHref} target="_blank" className="px-4 py-2 rounded-lg bg-primary text-background">فتح واتساب</a>
              <a href="/" className="px-4 py-2 rounded-lg border border-border">العودة للرئيسية</a>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}