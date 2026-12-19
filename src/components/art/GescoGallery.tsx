import { useState } from "react";
import { SiTwitch } from "react-icons/si";
import useTranslations from "../hooks/useTranslations";
import Screenshot from "./Screenshot";
import epic from "../../assets/images/gesco-epic.webp";
import drops from "../../assets/images/gesco-drops.webp";
import pickem from "../../assets/images/gesco-pickem.webp";

const photos = [
  { title: "Twitch Drops", src: drops, topic: "Rust · Rustmas 2026" },
  { title: "Epic Games", src: epic, topic: "PlateUp!" },
  { title: "Pick’em", src: pickem, topic: "Counter-Strike 2" },
];

export function GescoCover() {
  return (
    <div className="gesco-cover" aria-hidden="true">
      <SiTwitch />
      <img src={photos[0].src} alt="" width="480" height="372" loading="lazy" />
    </div>
  );
}

export default function GescoGallery() {
  const [selected, setSelected] = useState(0);
  const t = useTranslations();
  const current = photos[selected];
  return (
    <figure className="gesco-gallery">
      <div role="group" aria-label={t.evidence}>
        {photos.map(({ title }, i) => (
          <button key={title} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {title}
          </button>
        ))}
      </div>
      <div className="gesco-shot" aria-live="polite">
        <Screenshot key={current.src} src={current.src} alt={`${t.botAlt}: ${current.title} · ${current.topic}`} />
      </div>
    </figure>
  );
}
