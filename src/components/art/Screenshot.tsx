import { useRef } from "react";
import { FiMove, FiX, FiZoomIn } from "react-icons/fi";
import useTranslations from "../hooks/useTranslations";

interface ScreenshotProps {
  src: string;
  alt: string;
  className?: string;
}

export default function Screenshot({ src, alt, className }: ScreenshotProps) {
  const t = useTranslations();
  const viewer = useRef<HTMLDialogElement>(null);
  const imageArea = useRef<HTMLDivElement>(null);

  return (
    <>
      <button type="button" className="open-capture" aria-haspopup="dialog"
        onClick={() => viewer.current?.showModal()}>
        <img src={src} alt={alt} className={className} />
        <span><FiZoomIn aria-hidden="true" />{t.enlarge}</span>
      </button>
      <dialog ref={viewer} className="capture-viewer" aria-label={alt}
        onClose={() => imageArea.current?.scrollTo(0, 0)}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}>
        <div className="capture-toolbar">
          <span><FiMove aria-hidden="true" />{t.pan}</span>
          <button type="button" onClick={() => viewer.current?.close()}>{t.close}<FiX aria-hidden="true" /></button>
        </div>
        <div ref={imageArea} className="capture-scroll" tabIndex={0} role="region" aria-label={t.evidence}>
          <img src={src} alt={alt} />
        </div>
      </dialog>
    </>
  );
}
