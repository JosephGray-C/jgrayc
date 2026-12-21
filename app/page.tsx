import { ExperienceSection } from "./components/experience-section";
import { Hero } from "./components/hero";

export default function Home() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <header className="site-shell flex items-center justify-between gap-6 border-b border-line py-6 sm:py-8">
        <a href="#perfil" aria-label="Joseph Gray, inicio" className="wordmark text-xl font-semibold tracking-tight">
          jgrayc<span className="text-accent">.</span>
        </a>
        <nav aria-label="Navegación principal" className="flex gap-6 text-sm sm:gap-9">
          <a className="nav-link" href="#perfil">Perfil</a>
          <a className="nav-link" href="#experiencia">Experiencia <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <ExperienceSection />
      </main>
    </>
  );
}
