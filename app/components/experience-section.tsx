import Image, { type StaticImageData } from "next/image";
import innovateImage from "@/public/innovate-img-1.png";
import tuberticoImage from "@/public/tubertico-img-2.png";
import odooImage from "@/public/odoo-img-1.png";

type Experience = {
  id: string;
  company: string;
  role: string;
  category: string;
  description: string;
  areas: string[];
  image: StaticImageData;
  imageAlt: string;
  imageClass: string;
  stageClass: string;
};

const experiences: Experience[] = [
  {
    id: "innovate-english",
    company: "Innovate English",
    role: "Full Stack Development",
    category: "Plataforma educativa",
    description: "Desarrollo integral de una plataforma web educativa, abarcando el frontend, backend, configuración de pipelines CI/CD y despliegue de la aplicación.",
    areas: ["Frontend", "Backend", "CI/CD", "Despliegue"],
    image: innovateImage,
    imageAlt: "Mascota azul de Innovate English con audífonos frente a una computadora portátil",
    imageClass: "w-[72%] max-w-[355px]",
    stageClass: "bg-innovate",
  },
  {
    id: "tubertico",
    company: "Tubertico",
    role: "Full Stack Contributor",
    category: "Software interno",
    description: "Contribuidor activo en el desarrollo y mantenimiento del software interno de la empresa, participando en la implementación de mejoras y funcionalidades tanto en frontend como en backend.",
    areas: ["Frontend", "Backend", "Mantenimiento"],
    image: tuberticoImage,
    imageAlt: "Logotipo de Tubertico con una planta y el nombre de la empresa",
    imageClass: "w-[68%] max-w-[340px]",
    stageClass: "bg-tubertico",
  },
  {
    id: "odoo",
    company: "Odoo",
    role: "Software & Server Maintenance",
    category: "Software e infraestructura",
    description: "Mantenimiento de software y servidores Linux destinados a entornos de pruebas de Odoo, una plataforma de gestión empresarial de código abierto.",
    areas: ["Linux", "Servidores", "Entornos de pruebas"],
    image: odooImage,
    imageAlt: "Logotipo de Odoo en sus colores violeta y gris",
    imageClass: "w-[70%] max-w-[370px]",
    stageClass: "bg-odoo",
  },
];

function ExperienceRow({ experience, index }: { experience: Experience; index: number }) {
  const imageOnLeft = index % 2 === 1;

  return (
    <article aria-labelledby={`${experience.id}-title`} className="grid items-center gap-9 border-t border-line py-10 sm:gap-12 sm:py-14 lg:grid-cols-2 lg:gap-20 lg:py-16">
      <div className={imageOnLeft ? "lg:col-start-2 lg:row-start-1" : ""}>
        <p className="eyebrow mb-7 flex items-center gap-4 text-muted">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span aria-hidden="true" className="h-px w-7 bg-line" />
          {experience.category}
        </p>
        <h3 id={`${experience.id}-title`} className="text-[clamp(2rem,3.5vw,3rem)] leading-tight font-medium tracking-[-0.045em]">{experience.company}</h3>
        <p lang="en" className="mt-3 text-sm font-medium text-accent sm:text-base">{experience.role}</p>
        <p className="mt-5 max-w-lg text-base leading-[1.85] text-muted">{experience.description}</p>
        <ul aria-label={`Áreas de trabajo en ${experience.company}`} className="mt-7 flex flex-wrap gap-2">
          {experience.areas.map((area) => (
            <li key={area} className="rounded-sm border border-line px-3 py-1.5 font-mono text-[11px] text-muted">{area}</li>
          ))}
        </ul>
      </div>
      <div className={`experience-image relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-sm ${experience.stageClass} ${imageOnLeft ? "lg:col-start-1 lg:row-start-1" : ""}`}>
        <span aria-hidden="true" className="absolute top-5 left-5 font-mono text-[10px] tracking-[0.1em] text-muted">{String(index + 1).padStart(2, "0")} / {experience.company.toUpperCase()}</span>
        <Image
          src={experience.image}
          alt={experience.imageAlt}
          sizes="(min-width: 1280px) 370px, (min-width: 1024px) 30vw, (min-width: 640px) 355px, 70vw"
          className={`h-auto object-contain ${experience.imageClass}`}
        />
      </div>
    </article>
  );
}

export function ExperienceSection() {
  return (
    <section id="experiencia" aria-labelledby="experience-title" className="border-t border-line bg-surface">
      <div className="site-shell pb-8 pt-14 sm:pb-12 sm:pt-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            <p className="eyebrow mb-4 text-muted">Del desarrollo al despliegue</p>
            <h2 id="experience-title" className="text-[clamp(2.2rem,5vw,4rem)] leading-[1.1] font-medium tracking-[-0.055em]">Experiencia<br className="sm:hidden" /> profesional<span className="text-accent">.</span></h2>
          </div>
          <span aria-label="3 experiencias" className="font-mono text-sm text-muted">(03)</span>
        </div>
        {experiences.map((experience, index) => (
          <ExperienceRow key={experience.id} experience={experience} index={index} />
        ))}
      </div>
    </section>
  );
}
