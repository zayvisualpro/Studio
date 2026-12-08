import React, { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Play,
  MessageSquare,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { BRAND, UI_COPY } from '../data/studioData';

const FORMAT_OPTIONS = [
  { id: 'shorts', fr: 'Shorts / Reels 9:16', en: '9:16 Shorts / Reels' },
  { id: 'youtube', fr: 'YouTube Long 16:9', en: 'Long-Form YouTube' },
  { id: 'motion', fr: 'Motion Design AE', en: 'AE Motion Design' },
  { id: 'podcast', fr: 'Podcast / Interview', en: 'Podcast / Interview' },
  { id: 'pack', fr: 'Pack Mensuel', en: 'Monthly Retainer' },
];

const copyTextSafe = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }
};

const QuoteContact = ({ lang, selectedFormat, onSelectFormat }) => {
  const t = UI_COPY[lang].contact;
  const [selectedFreq, setSelectedFreq] = useState('once');
  const [clientContact, setClientContact] = useState('');
  const [channelOrBrand, setChannelOrBrand] = useState('');
  const [brief, setBrief] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [copiedDiscord, setCopiedDiscord] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const activeFormatObj = FORMAT_OPTIONS.find((f) => f.id === selectedFormat) || FORMAT_OPTIONS[0];
  const activeFreqObj = t.freqs.find((f) => f.id === selectedFreq) || t.freqs[0];

  const liveSubject =
    lang === 'fr'
      ? `Demande de devis ZayVisual — ${activeFormatObj.fr}${channelOrBrand.trim() ? ` (${channelOrBrand.trim()})` : ''}`
      : `ZayVisual Quote Request — ${activeFormatObj.en}${channelOrBrand.trim() ? ` (${channelOrBrand.trim()})` : ''}`;

  const liveBody =
    lang === 'fr'
      ? [
          `Bonjour ZayVisual (Antony),`,
          ``,
          `• Format : ${activeFormatObj.fr}`,
          `• Volume : ${activeFreqObj.label}`,
          clientContact.trim() ? `• Contact : ${clientContact.trim()}` : null,
          channelOrBrand.trim() ? `• Chaîne / Marque : ${channelOrBrand.trim()}` : null,
          ``,
          `Brief :`,
          brief.trim() || "J'aimerais obtenir un devis et vos disponibilités pour ce projet vidéo.",
        ]
          .filter((l) => l !== null)
          .join('\n')
      : [
          `Hi ZayVisual (Antony),`,
          ``,
          `• Format: ${activeFormatObj.en}`,
          `• Volume: ${activeFreqObj.label}`,
          clientContact.trim() ? `• Contact: ${clientContact.trim()}` : null,
          channelOrBrand.trim() ? `• Channel / Brand: ${channelOrBrand.trim()}` : null,
          ``,
          `Brief:`,
          brief.trim() || "I'd love to get a custom quote and turnaround estimate for this video project.",
        ]
          .filter((l) => l !== null)
          .join('\n');

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    BRAND.email
  )}&su=${encodeURIComponent(liveSubject)}&body=${encodeURIComponent(liveBody)}`;
  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    BRAND.email
  )}&subject=${encodeURIComponent(liveSubject)}&body=${encodeURIComponent(liveBody)}`;
  const mailtoUrl = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    liveSubject
  )}&body=${encodeURIComponent(liveBody)}`;

  const handleCopyDiscord = async () => {
    await copyTextSafe(BRAND.discord);
    setCopiedDiscord(true);
    setTimeout(() => setCopiedDiscord(false), 2400);
  };

  const handleCopyEmail = async () => {
    await copyTextSafe(BRAND.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  const handleCopyDiscordBrief = async () => {
    await copyTextSafe(liveBody);
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 3000);
  };

  const handleSubmitQuote = async (e) => {
    e.preventDefault();
    if (honeypot) return;

    if (!clientContact.trim()) {
      setSubmitStatus('error');
      setFeedbackMsg(t.errorEmpty);
      return;
    }

    setSubmitStatus('sending');
    setFeedbackMsg('');

    try {
      const isEmail = clientContact.includes('@');
      const payload = {
        _subject: liveSubject,
        _template: 'table',
        _captcha: 'false',
        _url: BRAND.siteUrl,
        ...(isEmail ? { _replyto: clientContact.trim() } : {}),
        Source: 'ZayVisual Studio (Client)',
        Langue: lang.toUpperCase(),
        Format: activeFormatObj[lang],
        Frequence: activeFreqObj.label,
        Contact_Client: clientContact.trim(),
        Chaine_Ou_Marque: channelOrBrand.trim() || 'Non précisée',
        Brief: brief.trim() || 'Demande de devis rapide',
      };

      const response = await fetch(`https://formsubmit.co/ajax/${BRAND.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && (data.success === 'true' || data.success === true)) {
        setSubmitStatus('success');
        setFeedbackMsg(t.successMsg);
        setClientContact('');
        setChannelOrBrand('');
        setBrief('');
      } else {
        setSubmitStatus('error');
        setFeedbackMsg(t.errorSend);
      }
    } catch {
      setSubmitStatus('error');
      setFeedbackMsg(t.errorSend);
    }
  };

  return (
    <section id="contact" className="bg-[#080709] text-[#E4ECE5] relative overflow-hidden">
      {/* FULL-BLEED KINETIC TICKER */}
      <div className="w-full h-1.5 palette-bar" aria-hidden="true" />
      <div className="w-full bg-[#FFBC42] text-[#080709] py-3.5 overflow-hidden border-b border-[#080709] select-none">
        <div className="animate-ticker flex items-center gap-8 font-display font-extrabold text-sm sm:text-base uppercase tracking-[0.14em]">
          {[...t.ticker, ...t.ticker, ...t.ticker, ...t.ticker].map((text, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 shrink-0">
              <span>{text}</span>
              <span className="text-[#FF3B1F]">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-24 sm:py-32 relative z-10">
        {/* Giant Header */}
        <div className="pb-12 mb-14 border-b border-[#E4ECE5]/15 reveal-init">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#73D2DE] font-bold block mb-4">
            {t.eyebrow}
          </span>
          <h2 className="font-display font-extrabold uppercase text-[clamp(1.95rem,6.8vw,6.4rem)] leading-[0.88] tracking-[-0.04em] text-[#E4ECE5]">
            {t.titleA}{' '}
            <span className="font-serif italic font-normal lowercase tracking-normal text-[#73D2DE]">
              {t.titleB}
            </span>
          </h2>
          <p className="mt-6 max-w-xl text-sm sm:text-base text-[#E4ECE5]/72 font-light leading-relaxed">
            {t.desc}
          </p>
        </div>

        {/* 2-Column Client Conversion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Left 5 Cols: Discord + Email + YouTube */}
          <div className="lg:col-span-5 flex flex-col gap-5 reveal-init">
            {/* Discord Primary Card */}
            <div className="editorial-frame border-t-2 border-t-[#8F2D56] p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] mb-3">
                  <span className="inline-flex items-center gap-2 text-[#FFBC42] font-bold">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>DISCORD DIRECT</span>
                  </span>
                  <span className="px-2 py-0.5 bg-[#8F2D56] text-[#E4ECE5] font-bold">FAST</span>
                </div>
                <h3 className="font-serif italic text-3xl text-[#E4ECE5] mb-1">
                  {BRAND.discord}
                </h3>
                <p className="text-xs text-[#E4ECE5]/65 font-light">{t.discordSub}</p>
              </div>

              <button
                type="button"
                data-cursor="COPIER"
                onClick={handleCopyDiscord}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  copiedDiscord
                    ? 'bg-[#73D2DE] text-[#080709]'
                    : 'bg-[#FFBC42] hover:bg-[#FF3B1F] text-[#080709]'
                }`}
              >
                {copiedDiscord ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t.copiedDiscord}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{t.copyDiscord}</span>
                  </>
                )}
              </button>
            </div>

            {/* Email Card */}
            <div className="editorial-frame border-t-2 border-t-[#FF3B1F] p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] mb-3">
                  <span className="inline-flex items-center gap-2 text-[#FF3B1F] font-bold">
                    <Mail className="w-3.5 h-3.5" />
                    <span>{t.emailTitle}</span>
                  </span>
                  <span className="text-[#73D2DE]">&lt; 24H</span>
                </div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-serif italic text-2xl sm:text-3xl text-[#E4ECE5] hover:text-[#FFBC42] transition-colors break-all block mb-1"
                >
                  {BRAND.email}
                </a>
                <p className="text-xs text-[#E4ECE5]/60 font-light">{t.emailSub}</p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={gmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#FF3B1F] hover:bg-[#FFBC42] text-[#080709] px-4 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>{t.writeGmail}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  data-cursor="COPIER"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                    copiedEmail
                      ? 'bg-[#FFBC42] border-[#FFBC42] text-[#080709] font-bold'
                      : 'border-[#73D2DE]/45 hover:border-[#73D2DE] text-[#73D2DE]'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* YouTube Playlist Card */}
            <a
              href={BRAND.youtubePlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-frame border-t-2 border-t-[#218380] p-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 bg-[#218380] text-[#E4ECE5] flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E4ECE5]">
                    {t.ytTitle}
                  </p>
                  <p className="text-xs text-[#E4ECE5]/55 font-light">{t.ytSub}</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#73D2DE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Right 7 Cols: Interactive Custom Quote Builder */}
          <form
            onSubmit={handleSubmitQuote}
            className="lg:col-span-7 editorial-frame border-t-2 border-t-[#FFBC42] p-6 sm:p-9 flex flex-col justify-between gap-6 reveal-init"
            style={{ transitionDelay: '100ms' }}
          >
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#FFBC42] font-bold block mb-1.5">
                  {t.formEyebrow}
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-[#E4ECE5]">
                  {t.formTitle}
                </h3>
                <p className="text-xs text-[#E4ECE5]/58 font-light mt-1">{t.formSub}</p>
              </div>

              {/* Format Pills */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-2">
                  {t.formatLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {FORMAT_OPTIONS.map((opt) => {
                    const active = selectedFormat === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSelectFormat(opt.id)}
                        className={`px-3 py-2 font-mono text-[10.5px] uppercase tracking-wider border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FF3B1F] border-[#FF3B1F] text-[#080709] font-bold'
                            : 'border-[#E4ECE5]/15 text-[#E4ECE5]/68 hover:border-[#FFBC42] hover:text-[#E4ECE5]'
                        }`}
                      >
                        {opt[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Frequency Pills */}
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-2">
                  {t.freqLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {t.freqs.map((freq) => {
                    const active = selectedFreq === freq.id;
                    return (
                      <button
                        key={freq.id}
                        type="button"
                        onClick={() => setSelectedFreq(freq.id)}
                        className={`px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-wider border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#218380] border-[#73D2DE] text-[#E4ECE5] font-bold'
                            : 'border-[#E4ECE5]/15 text-[#E4ECE5]/65 hover:border-[#73D2DE]'
                        }`}
                      >
                        {freq.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Contact + Channel/Brand */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="client-contact"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-1.5"
                  >
                    {t.contactInputLabel}
                  </label>
                  <input
                    id="client-contact"
                    type="text"
                    required
                    value={clientContact}
                    onChange={(e) => {
                      setClientContact(e.target.value);
                      if (submitStatus !== 'idle') setSubmitStatus('idle');
                    }}
                    placeholder={t.contactPlaceholder}
                    className="w-full px-4 py-3 bg-[#080709] border border-[#E4ECE5]/18 focus:border-[#73D2DE] focus:outline-none text-xs sm:text-sm text-[#E4ECE5] placeholder:text-[#E4ECE5]/30 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="client-channel"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-1.5"
                  >
                    {t.channelLabel}
                  </label>
                  <input
                    id="client-channel"
                    type="text"
                    value={channelOrBrand}
                    onChange={(e) => setChannelOrBrand(e.target.value)}
                    placeholder={t.channelPlaceholder}
                    className="w-full px-4 py-3 bg-[#080709] border border-[#E4ECE5]/18 focus:border-[#73D2DE] focus:outline-none text-xs sm:text-sm text-[#E4ECE5] placeholder:text-[#E4ECE5]/30 transition-colors"
                  />
                </div>
              </div>

              {/* Brief */}
              <div>
                <label
                  htmlFor="client-brief"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#E4ECE5]/55 mb-1.5"
                >
                  {t.briefLabel}
                </label>
                <textarea
                  id="client-brief"
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder={t.briefPlaceholder}
                  className="w-full px-4 py-3 bg-[#080709] border border-[#E4ECE5]/18 focus:border-[#73D2DE] focus:outline-none text-xs sm:text-sm text-[#E4ECE5] placeholder:text-[#E4ECE5]/30 transition-colors resize-none"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="p-4 border border-[#73D2DE] bg-[#218380]/25 text-xs text-[#E4ECE5] flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#FFBC42] shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 border border-[#FF3B1F] bg-[#FF3B1F]/15 text-xs text-[#E4ECE5] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#FFBC42] shrink-0 mt-0.5" />
                  <span>{feedbackMsg}</span>
                </div>
              )}
            </div>

            {/* Submit + Discord Brief Copy + Webmail Links */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={submitStatus === 'sending'}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF3B1F] hover:bg-[#FFBC42] disabled:opacity-60 text-[#080709] px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  {submitStatus === 'sending' ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{t.sendingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>{t.submitBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyDiscordBrief}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
                    copiedBrief
                      ? 'bg-[#FFBC42] border-[#FFBC42] text-[#080709] font-bold'
                      : 'border-[#73D2DE]/45 hover:border-[#73D2DE] text-[#73D2DE]'
                  }`}
                >
                  {copiedBrief ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.copiedBrief}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.copyDiscordBrief}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E4ECE5]/10 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E4ECE5]/50">
                <span>{t.openPreFilled}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 border border-[#E4ECE5]/18 hover:border-[#FFBC42] text-[#E4ECE5]/80 hover:text-[#FFBC42] transition-colors"
                  >
                    Gmail ↗
                  </a>
                  <a
                    href={outlookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 border border-[#E4ECE5]/18 hover:border-[#73D2DE] text-[#E4ECE5]/80 hover:text-[#73D2DE] transition-colors"
                  >
                    Outlook ↗
                  </a>
                  <a
                    href={mailtoUrl}
                    className="px-2.5 py-1 border border-[#E4ECE5]/18 hover:border-[#FF3B1F] text-[#E4ECE5]/80 hover:text-[#FF3B1F] transition-colors"
                  >
                    Mail ↗
                  </a>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Bottom Status Bar */}
        <div className="pt-6 border-t border-[#E4ECE5]/12 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E4ECE5]/65 reveal-init">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 bg-[#73D2DE]" />
            <span>{t.bottomLeft}</span>
          </span>
          <span className="text-[#FFBC42]">{t.bottomRight}</span>
        </div>
      </div>
    </section>
  );
};

export default QuoteContact;
