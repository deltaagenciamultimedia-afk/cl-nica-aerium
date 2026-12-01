// Teléfonos, correo y horarios siguen heredados del documento de Clínica Respiratoria
// y de Alergias: deben validarse antes de publicar como datos oficiales de Aerium.
export const contact = {
  address: "Calle 147 No. 17-78, Edificio Soko 147, Oficina 208, Bogotá",
  phones: ["301 510 2176", "300 910 9854"],
  whatsapp: "573015102176",
  email: "citas2@clinialergias.com",
  hours: "Lunes a viernes: 8:00 a. m. – 12:00 m. y 1:00 p. m. – 4:00 p. m.",
};

// Reserva en línea oficial de Aerium (HealthAtom): el paciente elige fecha y hora.
export const bookingUrl = "https://ff.healthatom.io/ivIXlb";

export const clinic = {
  about: "En Aerium Medical Center ofrecemos una atención especializada, integral y de alta calidad, con un equipo multidisciplinario y tecnología diagnóstica avanzada para el cuidado de la salud respiratoria, alérgica, infecciosa y del sueño.",
  focus: "Atención segura, humanizada y basada en la mejor evidencia científica.",
  prevention: "Con un enfoque en prevención, diagnóstico oportuno y tratamiento personalizado.",
  approach: [
    { title: "Atención integral", detail: "Acompañamiento en las distintas etapas de la vida." },
    { title: "Diagnóstico preciso", detail: "Apoyo de tecnología diagnóstica avanzada." },
    { title: "Equipos especializados", detail: "Profesionales con amplia experiencia en sus áreas." },
    { title: "Coordinación entre especialidades", detail: "Un abordaje articulado para un manejo completo." },
    { title: "Atención a la medida", detail: "Paquetes según las necesidades del paciente y/o asegurador." },
  ],
  packagesIntro: "Según las necesidades del paciente y/o asegurador: consultas, pruebas diagnósticas y seguimiento especializado.",
  packages: [
    { title: "Paquetes preventivos", detail: "Para una detección temprana." },
    { title: "Paquetes diagnósticos", detail: "Para un abordaje integral." },
    { title: "Paquetes de seguimiento", detail: "Para el control de enfermedades crónicas." },
  ],
  reasons: [
    "Atención especializada y oportuna",
    "Alta calidad y seguridad",
    "Experiencia centrada en el paciente",
    "Soluciones flexibles para pacientes, aseguradores y empresas",
  ],
};

export type Specialty = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  servicesTitle: string;
  services: { name: string; detail?: string }[];
  benefits: string[];
  closing: string;
};

export const specialties: Specialty[] = [
  {
    slug: "alergologia",
    name: "Alergología",
    tagline: "Diagnóstico y tratamiento especializado para una mejor calidad de vida.",
    description:
      "Evaluamos y tratamos enfermedades alérgicas en niños, adolescentes y adultos, con un enfoque integral para el control de síntomas y la prevención de complicaciones.",
    servicesTitle: "Nuestros servicios",
    services: [
      { name: "Consulta de primera vez" },
      { name: "Consulta de control" },
      { name: "Pruebas de alergia", detail: "Prick test (pruebas cutáneas), pruebas epicutáneas (patch test), provocaciones oral y nasal." },
      { name: "Aplicación de inmunoterapia alérgeno-específica" },
    ],
    benefits: [
      "Identificar alérgenos responsables de los síntomas",
      "Guiar un tratamiento personalizado",
      "Mejorar la calidad de vida",
      "Prevenir complicaciones a largo plazo",
    ],
    closing: "Manejo integral de alergias respiratorias, alimentarias, cutáneas y medicamentosas.",
  },
  {
    slug: "infectologia",
    name: "Infectología",
    tagline: "Prevención, diagnóstico y tratamiento de enfermedades infecciosas.",
    description:
      "Brindamos atención especializada en el diagnóstico, tratamiento y seguimiento de enfermedades infecciosas, con un enfoque en la prevención y el cuidado integral del paciente.",
    servicesTitle: "Nuestros servicios",
    services: [
      { name: "Consulta de primera vez" },
      { name: "Consulta de control" },
      { name: "Pruebas rápidas para ITS", detail: "VIH, sífilis, hepatitis B, hepatitis C, entre otras según necesidad." },
    ],
    benefits: [
      "Diagnóstico oportuno",
      "Inicio rápido de tratamiento",
      "Prevención de transmisión",
      "Acompañamiento y seguimiento especializado",
    ],
    closing: "Confidencialidad, atención sin estigma y enfoque en la salud integral.",
  },
  {
    slug: "pruebas-respiratorias",
    name: "Pruebas Respiratorias",
    tagline: "Evaluación funcional para un diagnóstico preciso.",
    description:
      "Contamos con tecnología avanzada para la evaluación de la función pulmonar, apoyando el diagnóstico y seguimiento de enfermedades respiratorias.",
    servicesTitle: "Nuestros servicios",
    services: [
      { name: "Espirometría", detail: "Evalúa la capacidad y el flujo pulmonar; útil en el diagnóstico de asma, EPOC y otras enfermedades respiratorias." },
      { name: "Oscilometría", detail: "Método no invasivo que evalúa la resistencia de las vías aéreas, especialmente útil en niños y pacientes que no pueden realizar espirometría." },
    ],
    benefits: [
      "Diagnóstico y seguimiento de enfermedades respiratorias",
      "Evaluación de la respuesta al tratamiento",
      "Apoyo en estudios preoperatorios",
      "Procedimientos seguros, rápidos y no invasivos",
    ],
    closing: "Resultados confiables con equipos de última generación.",
  },
  {
    slug: "estudios-de-sueno",
    name: "Estudios de Sueño",
    tagline: "Diagnóstico especializado para un mejor descanso y calidad de vida.",
    description:
      "Evaluamos los trastornos del sueño con tecnología avanzada y un equipo especializado, para un diagnóstico preciso y un tratamiento oportuno.",
    servicesTitle: "Nuestros servicios",
    services: [
      { name: "Polisomnografía", detail: "Estudio completo que registra la actividad cerebral, respiratoria, cardíaca y muscular durante el sueño, para el diagnóstico de apnea del sueño, insomnio y otros trastornos respiratorios del dormir." },
    ],
    benefits: [
      "Diagnóstico preciso de trastornos del sueño",
      "Evaluación integral de la calidad del sueño",
      "Planeación de tratamiento personalizado",
      "Mejora en la calidad de vida y el desempeño diario",
    ],
    closing: "Ambientes cómodos, seguros y diseñados para tu bienestar.",
  },
  {
    slug: "consultas-por-especialistas",
    name: "Consultas por Especialistas",
    tagline: "Un equipo multidisciplinario para tu cuidado integral.",
    description:
      "Contamos con especialistas de amplia experiencia, que brindan una atención personalizada y coordinada para el diagnóstico, tratamiento y seguimiento de diversas condiciones de salud.",
    servicesTitle: "Nuestros especialistas",
    services: [
      { name: "Medicina Interna", detail: "Manejo integral de enfermedades crónicas y condiciones médicas complejas." },
      { name: "Pediatría", detail: "Atención especializada para el cuidado de la salud en niños y adolescentes." },
      { name: "Inmunología", detail: "Evaluación y manejo de inmunodeficiencias y enfermedades autoinmunes." },
    ],
    benefits: [
      "Atención personalizada y coordinada",
      "Diagnóstico, tratamiento y seguimiento",
      "Manejo de condiciones crónicas y complejas",
      "Cuidado en todas las etapas de la vida",
    ],
    closing: "Trabajo interdisciplinario para un enfoque integral en el cuidado de tu salud.",
  },
];

export function whatsappLink(text: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}
