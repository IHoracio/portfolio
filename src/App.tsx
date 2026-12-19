import { useLayoutEffect, useState } from "react";
import useTranslations from "./components/hooks/useTranslations";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Inicio from "./components/sections/inicio";
import Proyectos from "./components/sections/proyectos";
import Infraestructura from "./components/infra/Infraestructura";
import type { InfraRoute } from "./components/infra/infraCopy";
import SobreMi from "./components/sections/sobreMi";
import Contacto from "./components/sections/contacto";

export default function App() {
  const t = useTranslations();
  const [route, setRoute] = useState<InfraRoute>("site");
  const [about, setAbout] = useState(() => location.hash === "#sobre-mi");

  useLayoutEffect(() => {
    // The browser may have looked for the fragment before React mounted the sections.
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
    const showProfile = () => {
      if (location.hash === "#sobre-mi") setAbout(true);
    };
    window.addEventListener("hashchange", showProfile);
    return () => window.removeEventListener("hashchange", showProfile);
  }, []);

  return (
    <>
      <a className="skip" href="#inicio">{t.skip}</a>
      <Header onAbout={() => setAbout(true)} />
      <main id="inicio">
        <Inicio />
        <SobreMi open={about} onToggle={() => setAbout(!about)} />
        <Proyectos onFollowRoute={setRoute} />
        <section id="infraestructura" className="wrap section" aria-labelledby="infra-title">
          <h2 id="infra-title">{t.infra}</h2>
          <Infraestructura activeRoute={route} setActiveRoute={setRoute} />
        </section>
        <Contacto />
      </main>
      <Footer />
    </>
  );
}
