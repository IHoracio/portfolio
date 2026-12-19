import { useEffect, useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin } from "react-icons/fi";
import useTranslations from "../hooks/useTranslations";

const email = "mariomartinmorilla@gmail.com";
const phone = "+34629436189";

function CopyButton({ value, label }: { value: string; label: string }) {
  const t = useTranslations();
  const [result, setResult] = useState<"copied" | "notCopied" | null>(null);

  useEffect(() => {
    if (!result) return;
    const timer = window.setTimeout(() => setResult(null), 2600);
    return () => window.clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setResult("copied");
    } catch {
      setResult("notCopied");
    }
  }

  return (
    <>
      <button className="copy" type="button" aria-label={`${result ? `${t[result]} · ` : ""}${t.copy} ${label}`} onClick={copy}>
        {result === "copied" ? <FiCheck /> : <FiCopy />}
        <span aria-hidden="true">{result && t[result]}</span>
      </button>
      <span className="sr-only" role="status">{result && t[result]}</span>
    </>
  );
}

export default function Contacto() {
  const t = useTranslations();
  return (
    <section id="contacto" className="wrap section contact" aria-labelledby="contact-title">
      <h2 id="contact-title">{t.contact}</h2>
      <div className="contact-grid">
        <div>
          <div className="contact-value">
            <a href={`mailto:${email}`}>{email}</a>
            <CopyButton value={email} label={t.email} />
          </div>
          <div className="contact-value">
            <a href={`tel:${phone}`}>+34 629 43 61 89</a>
            <CopyButton value={phone} label={t.phone} />
          </div>
        </div>
        <div className="social">
          <a href="https://github.com/IHoracio" target="_blank" rel="noreferrer">
            <FiGithub aria-hidden="true" />GitHub<FiArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://www.linkedin.com/in/mariomartinmorilla/" target="_blank" rel="noreferrer">
            <FiLinkedin aria-hidden="true" />LinkedIn<FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
