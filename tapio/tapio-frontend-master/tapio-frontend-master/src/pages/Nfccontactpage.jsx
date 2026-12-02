import { useState, memo, useCallback } from "react";

const OWNER_WHATSAPP = import.meta.env.VITE_PHONE_NUMBER; // ← Change to your WhatsApp number

const NfcIcon = memo(() => (
  <svg viewBox="0 0 40 40" fill="none" className="w-10 h-10">
    <circle cx="20" cy="20" r="19.5" stroke="rgba(115,37,224,0.4)" />
    <path
      d="M13 20 Q13 11 20 11"
      stroke="#7325e0"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M13 20 Q13 29 20 29"
      stroke="#7325e0"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M17 20 Q17 14 20 14"
      stroke="#a855f7"
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M17 20 Q17 26 20 26"
      stroke="#a855f7"
      strokeWidth="1.8"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="21" cy="20" r="2.5" fill="#7325e0" />
    <path
      d="M23 20 Q23 16 26 16"
      stroke="#7325e0"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M23 20 Q23 24 26 24"
      stroke="#7325e0"
      strokeWidth="1.6"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M24 20 Q24 13 28 13"
      stroke="rgba(115,37,224,0.45)"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M24 20 Q24 27 28 27"
      stroke="rgba(115,37,224,0.45)"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
));

const WhatsAppIcon = memo(() => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
));

const stats = [
  { value: "500+", label: "Clients Connected" },
  { value: "8yr", label: "Experience" },
  { value: "98%", label: "Satisfaction" },
];

const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "GitHub", href: "#" },
];
 const Field = memo(({ id, label, error, children }) => {
    return (
      <div className="flex flex-col gap-1">
        <label
          htmlFor={id}
          className="text-[10px] font-semibold tracking-widest uppercase text-purple-400"
        >
          {label}
        </label>
        {children}
        {error && <span className="text-[11px] text-red-400">{error}</span>}
      </div>
    );
  });
export default function NFCContactPage() {
  const [form, setForm] = useState({
    fname: "",
    lname: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(false);

  const update = useCallback((k, v) => {
    setForm((p) => ({ ...p, [k]: v }));
  }, []);

  const validate = () => {
    const e = {};
    if (!form.fname) e.fname = "Required";
    if (!form.phone) e.phone = "Invalid number";
    if (!form.subject) e.subject = "Required";
    if (!form.message) e.message = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const sendToWhatsApp = () => {
    if (!validate()) return;
    const fullName = [form.fname, form.lname].filter(Boolean).join(" ");
    const text = `👋 *New NFC Card Contact*\n\n*Name:* ${fullName}\n*Phone:* ${form.phone}\n*Subject:* ${form.subject}\n\n*Message:*\n${form.message}`;
    const url = `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`;
    setToast(true);
    setTimeout(() => setToast(false), 2800);
    setTimeout(() => window.open(url, "_blank"), 300);
  };

 

  const inputCls = (key) =>
    `w-full bg-black/40 border rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 outline-none transition-all duration-200 focus:ring-2 focus:ring-[#7325e0]/60 focus:border-[#7325e0] ${
      errors[key] ? "border-red-500" : "border-zinc-800 hover:border-zinc-600"
    }`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
        * { font-family: 'Outfit', sans-serif; }
        .mono { font-family: 'Space Mono', monospace; }
        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .card-pattern {
          background-image: radial-gradient(circle, rgba(115,37,224,0.12) 1px, transparent 1px);
          background-size: 28px 28px;
        }
        @keyframes float {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
        .animate-slide-up { animation: slideUp 0.5s ease both; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .pulse-ring::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid #7325e0;
          animation: pulse-ring 2s ease-out infinite;
        }
        .toast-enter { animation: slideUp 0.3s ease both; }
        .gradient-text {
          background: linear-gradient(135deg, #7325e0, #a855f7, #c084fc);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>

      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background orbs */}
        <div className="glow-orb w-96 h-96 bg-[#7325e0] opacity-10 top-[-100px] left-[-80px]" />
        <div className="glow-orb w-72 h-72 bg-purple-400 opacity-6 bottom-[-60px] right-[-60px]" />
        <div className="glow-orb w-48 h-48 bg-[#7325e0] opacity-8 top-1/2 left-1/3" />

        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-0 relative z-10">
          {/* ── LEFT PANEL ── */}
          <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#7325e0]/90 to-[#3d0fa8] rounded-3xl lg:rounded-r-none p-8 lg:p-12 overflow-hidden min-h-[500px]">
            {/* Dot pattern overlay */}
            <div className="card-pattern absolute inset-0 rounded-3xl lg:rounded-r-none" />

            {/* Decorative circles */}
            <div className="absolute bottom-[-60px] right-[-60px] w-56 h-56 rounded-full border border-white/10" />
            <div className="absolute bottom-[-20px] right-[-20px] w-32 h-32 rounded-full border border-white/10" />
            <div className="absolute top-1/2 left-[-40px] w-24 h-24 rounded-full border border-white/10" />

            <div className="relative z-10 flex flex-col h-full gap-8">
              {/* NFC Badge */}
              <div className="animate-slide-up flex items-center gap-3">
                <NfcIcon />
                <div>
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/60">
                    NFC Smart Card
                  </div>
                  <div className="text-xs text-white/80 font-medium">
                    Tap · Connect · Collaborate
                  </div>
                </div>
              </div>

              {/* Profile */}
              <div className="animate-slide-up delay-100 flex flex-col gap-5">
                {/* Avatar */}
                <div className="relative w-fit">
                  <div className="pulse-ring relative w-20 h-20 rounded-full bg-black/30 border-2 border-white/20 flex items-center justify-center text-2xl font-bold text-white backdrop-blur">
                    D
                  </div>
                  <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-400 rounded-full border-2 border-[#7325e0]" />
                </div>

                <div>
                  <h1 className="text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-none">
                    Dheepan
                  </h1>
                  <p className="text-purple-200 text-sm mt-1 font-medium">
                    Product Designer & Developer
                  </p>
                  <div className="inline-flex items-center gap-2 mt-2 bg-black/20 rounded-full px-3 py-1 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-xs text-white/70 mono">
                      RightUpNext Innovations
                    </span>
                  </div>
                </div>

                <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                  Building digital products that connect people. Scan the NFC
                  card or fill the form to start a conversation.
                </p>
              </div>

              {/* Stats */}
              <div className="animate-slide-up delay-200 grid grid-cols-3 gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="bg-black/20 backdrop-blur rounded-2xl p-3 border border-white/10 text-center"
                  >
                    <div className="text-xl font-extrabold text-white mono">
                      {s.value}
                    </div>
                    <div className="text-[10px] text-white/50 font-medium mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact chips */}
              <div className="animate-slide-up delay-300 flex flex-col gap-2">
                {[
                  {
                    icon: "📞",
                    text: import.meta.env.VITE_PHONE_NUMBER,
                    href: `tel:${import.meta.env.VITE_PHONE_NUMBER}`,
                  },
                  {
                    icon: "✉",
                    text: import.meta.env.VITE_EMAIL_ADDRESS,
                    href: `mailto:${import.meta.env.VITE_EMAIL_ADDRESS}`,
                  },
                  { icon: "🌐", text: "tapio.cards", href: "https://tapio.cards" },
                ].map((c) => (
                  <a
                    key={c.text}
                    href={c.href}
                    className="flex items-center gap-3 bg-black/20 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white/70 hover:text-white hover:border-white/30 transition-all duration-200 group"
                  >
                    <span className="text-base">{c.icon}</span>
                    <span className="font-medium">{c.text}</span>
                    <span className="ml-auto text-white/30 group-hover:text-white/60 text-xs">
                      →
                    </span>
                  </a>
                ))}
              </div>

              {/* Social */}
              <div className="flex items-center gap-3 mt-auto">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="mono text-[10px] font-bold text-white/40 hover:text-white tracking-widest uppercase transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className="bg-zinc-950 border border-zinc-800/60 rounded-3xl lg:rounded-l-none lg:border-l-0 p-8 lg:p-12 flex flex-col justify-center">
            {/* Header */}
            <div className="mb-8">
              <p className="mono text-[10px] text-[#7325e0] tracking-widest uppercase mb-2">
                // Get in touch
              </p>
              <h2 className="text-3xl font-extrabold">
                Send a <span className="gradient-text">Message</span>
              </h2>
              <p className="text-zinc-500 text-sm mt-1.5">
                Fill the form — it lands directly on WhatsApp
              </p>
            </div>

            {/* Form */}
            <div className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4">
                <Field id="fname" label="First name" error={errors.fname}>
                  <input
                    id="fname"
                    type="text"
                    placeholder="Ravi"
                    value={form.fname}
                    onChange={(e) => update("fname", e.target.value)}
                    className={inputCls("fname")}
                  />
                </Field>
                <Field id="lname" label="Last name">
                  <input
                    id="lname"
                    type="text"
                    placeholder="Kumar"
                    value={form.lname}
                    onChange={(e) => update("lname", e.target.value)}
                    className={inputCls("lname")}
                  />
                </Field>
              </div>

              <Field
                id="phone"
                label="Your WhatsApp number"
                error={errors.phone}
              >
                <input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputCls("phone")}
                />
              </Field>

              <Field id="subject" label="Subject" error={errors.subject}>
                <input
                  id="subject"
                  type="text"
                  placeholder="Project inquiry, partnership…"
                  value={form.subject}
                  onChange={(e) => update("subject", e.target.value)}
                  className={inputCls("subject")}
                />
              </Field>

              <Field id="message" label="Message" error={errors.message}>
                <textarea
                  id="message"
                  rows={4}
                  placeholder="Hi John, I'd love to connect about…"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className={`${inputCls("message")} resize-none leading-relaxed`}
                />
              </Field>

              {/* WhatsApp button */}
              <button
                onClick={sendToWhatsApp}
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1ebe5d] active:scale-[0.98] text-white font-bold text-base rounded-xl py-4 transition-all duration-200 shadow-lg shadow-green-900/20 mt-1"
              >
                <WhatsAppIcon />
                Send via WhatsApp
              </button>

              {/* Note */}
              <div className="flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <p className="text-zinc-600 text-xs text-center">
                  Message goes directly to John's WhatsApp
                </p>
              </div>
            </div>

            {/* Bottom brand */}
            <div className="mt-8 pt-6 border-t border-zinc-800/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <NfcIcon />
                <span className="mono text-[10px] text-zinc-600 tracking-widest uppercase">
                  NFC Card v2
                </span>
              </div>
              <div className="flex items-center gap-1.5 bg-[#7325e0]/10 border border-[#7325e0]/20 rounded-full px-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7325e0] animate-pulse" />
                <span className="mono text-[10px] text-[#a855f7] font-bold tracking-wider">
                  ACTIVE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 toast-enter flex items-center gap-2.5 bg-zinc-900 border border-green-500/40 rounded-full px-5 py-3 shadow-xl z-50">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-sm font-medium text-green-400">
              Opening WhatsApp…
            </span>
          </div>
        )}
      </div>
    </>
  );
}
