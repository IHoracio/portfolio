import { FiArrowUp } from "react-icons/fi";
import useTranslations from "../hooks/useTranslations";

export default function Footer() {
  const t = useTranslations();
  return (
    <footer className="wrap colophon">
      <span>© {new Date().getFullYear()} Mario Martín Morilla</span>
      <a href="#inicio">{t.top} <FiArrowUp aria-hidden="true" /></a>
    </footer>
  );
}
