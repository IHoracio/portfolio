import useTranslations from "../hooks/useTranslations";
import MiniPC from "./MiniPC";

// The scale sits behind the machine. Only the model responds to gestures.
function Turntable() {
  return (
    <svg className="turntable" viewBox="0 0 600 225" fill="none" stroke="currentColor" aria-hidden="true">
      <ellipse cx="300" cy="111" rx="283" ry="107" strokeOpacity=".38" />
      <ellipse cx="300" cy="111" rx="255" ry="95" strokeOpacity=".23" />
      {Array.from({ length: 144 }, (_, i) => {
        const angle = i * Math.PI / 72;
        const dx = Math.cos(angle), dy = Math.sin(angle);
        const size = i % 12 === 0 ? 13 : 6;
        return <line key={i} x1={300 + 273 * dx} y1={111 + 103 * dy}
          x2={300 + (273 - size) * dx} y2={111 + (103 - size * 0.45) * dy} />;
      })}
      <path d="M12 111h31m514 0h31M300 204v14" stroke="var(--accent)" strokeWidth="2" />
    </svg>
  );
}

export default function Machine() {
  const t = useTranslations();
  return (
    <figure className="machine">
      <div className="machine-stage">
        <Turntable />
        <MiniPC />
      </div>
      <figcaption className="machine-hint">
        <svg width="24" height="18" viewBox="0 0 26 18" fill="none" stroke="currentColor" aria-hidden="true">
          <path d="M8 13c-4-1-6-2.5-6-5s5-5 11-5 11 2.5 11 5-4 5-11 5m3-3-3 3 3 3" strokeWidth="1.5" />
        </svg>
        {t.rotate} · {t.lights}
      </figcaption>
    </figure>
  );
}
