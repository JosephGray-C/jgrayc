export function Hero() {
  return (
    <section id="perfil" aria-labelledby="hero-title" className="site-shell hero pb-12 pt-16 sm:pb-14 sm:pt-24 lg:pt-28">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 sm:mb-9">
        <p className="eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-2 w-2 bg-accent" />
          Portafolio profesional
        </p>
        <p className="eyebrow text-muted">Costa Rica</p>
      </div>

      <h1 id="hero-title" className="hero-name">Joseph Gray<span className="text-accent">.</span></h1>

      <div className="mt-9 grid gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <p lang="en" className="max-w-lg text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.15] font-medium tracking-[-0.045em]">
            Full Stack<br />Software Developer
          </p>
          <a href="#experiencia" className="experience-link mt-8 inline-flex min-h-12 items-center gap-6 border-b border-foreground pb-2 text-sm font-medium sm:mt-10">
            Explorar experiencia
            <span aria-hidden="true" className="link-arrow text-xl">↓</span>
          </a>
        </div>
        <div className="max-w-xl space-y-5 text-base leading-[1.85] text-muted">
          <p>
            Estudiante de último año de <strong className="font-medium text-foreground">Ingeniería de Software en la Universidad Latina de Costa Rica</strong>, con experiencia en desarrollo Full Stack, administración y mantenimiento de servidores Linux, configuración de pipelines CI/CD, despliegue de aplicaciones e infraestructura en la nube con AWS.
          </p>
          <p>
            Interesado en construir soluciones tecnológicas eficientes, escalables y mantenibles, aplicando buenas prácticas de ingeniería de software, automatización e infraestructura.
          </p>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 sm:mt-20">
        <p className="eyebrow text-muted">Áreas de enfoque</p>
        <ul aria-label="Áreas de enfoque" className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium sm:gap-x-8 sm:text-sm">
          <li>Full Stack</li>
          <li>Linux &amp; CI/CD</li>
          <li>Cloud · AWS</li>
        </ul>
      </div>
    </section>
  );
}
