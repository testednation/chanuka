import React, { useState } from 'react';
import { Mail, Send, Check, Copy, Download } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ShareModuleButton } from './ShareModuleButton';

const RECIPIENT_EMAIL = 'ishapacha770@gmail.com';

const FEEDBACK_TOPICS = [
  'General Feedback',
  'Chabad Song / Niggun Request',
  'Coloring Worksheet Idea',
  'Candle Lighting Question',
  'Community or Classroom Use',
] as const;

export function ContactFeedback() {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState<string>(FEEDBACK_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [downloadingZip, setDownloadingZip] = useState(false);
  const [zipStatus, setZipStatus] = useState<string | null>(null);

  const handleDownloadAppZip = async () => {
    setDownloadingZip(true);
    setZipStatus(null);
    try {
      const response = await fetch('/ohr-chanukah-app.zip');
      if (!response.ok) throw new Error('ZIP unavailable');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ohr-chanukah-app.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 1600);
      setZipStatus('Downloaded ohr-chanukah-app.zip (ready for Vercel).');
    } catch {
      const fallback = document.createElement('a');
      fallback.href = '/ohr-chanukah-app.zip';
      fallback.download = 'ohr-chanukah-app.zip';
      document.body.appendChild(fallback);
      fallback.click();
      document.body.removeChild(fallback);
    } finally {
      setDownloadingZip(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Ohr Chanukah · ${topic}] From ${name.trim() || 'A Visitor'}`);
    const bodyText = [
      `Name: ${name.trim()}`,
      `Reply-To Email: ${senderEmail.trim() || 'Not provided'}`,
      `Topic: ${topic}`,
      '',
      'Message:',
      message.trim(),
    ].join('\n');
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg(t.contact.validationError);
      return;
    }
    setErrorMsg(null);
    setSubmitted(true);

    // Launch user's email client pre-addressed to ishapacha770@gmail.com without using window.open
    const link = document.createElement('a');
    link.href = buildMailtoHref();
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RECIPIENT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  const handleCopyFullMessage = async () => {
    const formatted = `To: ${RECIPIENT_EMAIL}\nSubject: [Ohr Chanukah · ${topic}] From ${name.trim()}\nFrom: ${name.trim()} (${senderEmail.trim() || 'no email provided'})\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleReset = () => {
    setName('');
    setSenderEmail('');
    setTopic(FEEDBACK_TOPICS[0]);
    setMessage('');
    setSubmitted(false);
    setErrorMsg(null);
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-24 scroll-mt-4 md:scroll-mt-16 border-t border-[#E2DBD0] bg-[#F9F6F0] no-print"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Editorial Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#57534E] mb-2.5 sm:mb-3">
                {t.contact.kicker}
              </p>
              <h2
                id="contact-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-serif font-medium text-[#1C1917] tracking-tight"
              >
                {t.contact.heading}
              </h2>
              <p className="mt-2.5 sm:mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
                {t.contact.description}
              </p>
              <div className="mt-3">
                <ShareModuleButton
                  target={{ chapter: 'contact', anchor: 'contact' }}
                  title={t.contact.heading}
                  variant="subtle"
                />
              </div>
            </div>

            <div className="pt-6 border-t border-[#E2DBD0] space-y-3">
              <p className="text-xs font-medium text-[#57534E]">{t.contact.directEmail}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${RECIPIENT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[#1D3B6E] hover:underline break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  {RECIPIENT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 py-1.5 text-xs font-medium text-[#44403C] bg-[#EFEAE0] hover:bg-[#E2DBD0] rounded-lg sm:rounded-md transition-colors cursor-pointer touch-manipulation"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1D3B6E]" />
                      {t.contact.copied}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      {t.contact.copy}
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {t.contact.emailHelper}
              </p>
            </div>

            <div className="pt-6 border-t border-[#E2DBD0] space-y-3">
              <p className="text-xs font-medium text-[#57534E]">
                {t.contact.selfHostLabel}
              </p>
              <button
                type="button"
                onClick={handleDownloadAppZip}
                disabled={downloadingZip}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] py-2.5 rounded-xl sm:rounded-lg bg-white border border-[#D6CEBE] text-sm font-medium text-[#1C1917] hover:bg-[#EFEAE0] disabled:opacity-60 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
              >
                <Download className="w-4 h-4 text-[#1D3B6E]" />
                {downloadingZip ? t.contact.preparingZip : t.contact.downloadZip}
              </button>
              <p className="text-xs text-[#57534E] leading-relaxed">
                {t.contact.selfHostHelper}
              </p>
              {zipStatus && (
                <p className="text-xs font-medium text-[#1D3B6E]">{zipStatus}</p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive Feedback Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DBD0] p-5 sm:p-8">
            {submitted ? (
              <div className="space-y-5 py-4">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#1D3B6E] text-[#F9F6F0]">
                  <Check className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-medium text-[#1C1917]">
                    {t.contact.readyToSend} · {RECIPIENT_EMAIL}
                  </h3>
                  <p className="mt-2 text-sm text-[#44403C] leading-relaxed">
                    {t.contact.emailHelper}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#F9F6F0] border border-[#E2DBD0] text-sm text-[#292524] space-y-1.5">
                  <p className="text-xs text-[#57534E]">
                    {topic} · {name}
                  </p>
                  <p className="whitespace-pre-wrap leading-relaxed">{message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    {t.contact.openEmailApp}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyFullMessage}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F9F6F0] border border-[#D6CEBE] text-[#1C1917] hover:bg-[#EFEAE0] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copiedMessage ? <Check className="w-4 h-4 text-[#1D3B6E]" /> : <Copy className="w-4 h-4" />}
                    {copiedMessage ? t.contact.messageCopied : t.contact.copyMessage}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3 py-2 text-sm font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                  >
                    {t.contact.sendAnother}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      {t.contact.yourName}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Mendel Cohen"
                      className="w-full px-3.5 min-h-[48px] sm:min-h-0 py-2.5 text-base sm:text-sm rounded-lg border border-[#D6CEBE] bg-[#F9F6F0]/40 text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1D3B6E] focus:ring-1 focus:ring-[#1D3B6E]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#44403C] mb-1.5"
                    >
                      {t.contact.yourEmail}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 min-h-[48px] sm:min-h-0 py-2.5 text-base sm:text-sm rounded-lg border border-[#D6CEBE] bg-[#F9F6F0]/40 text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1D3B6E] focus:ring-1 focus:ring-[#1D3B6E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-medium text-[#44403C] mb-1.5"
                  >
                    {t.contact.topic}
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 min-h-[48px] sm:min-h-0 py-2.5 text-base sm:text-sm rounded-lg border border-[#D6CEBE] bg-[#F9F6F0]/40 text-[#1C1917] focus:outline-none focus:border-[#1D3B6E] focus:ring-1 focus:ring-[#1D3B6E]"
                  >
                    {FEEDBACK_TOPICS.map((topicItem) => (
                      <option key={topicItem} value={topicItem}>
                        {topicItem}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#44403C] mb-1.5"
                  >
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm rounded-lg border border-[#D6CEBE] bg-[#F9F6F0]/40 text-[#1C1917] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#1D3B6E] focus:ring-1 focus:ring-[#1D3B6E] resize-y"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 sm:gap-4 pt-1">
                  <span className="text-xs text-[#57534E] text-center sm:text-start">
                    {t.contact.sendsDirectly}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-5 min-h-[48px] sm:min-h-0 py-2.5 rounded-xl sm:rounded-lg bg-[#1D3B6E] text-[#F9F6F0] hover:bg-[#13284D] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D3B6E]"
                  >
                    <Send className="w-4 h-4" />
                    {t.contact.sendFeedback}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
