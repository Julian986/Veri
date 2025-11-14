type Service = {
  title: string
  desc: string
  href: string
}

const services: Service[] = [
  {
    title: 'Terapia Individual',
    desc:
      'Vamos a explorar juntos tus pensamientos, emociones y comportamiento. Te daremos las herramientas necesarias para recuperar tu paz mental y gestionar tanto tus emociones como cualquier situación que te angustie: ansiedad, duelos, depresión, etc.',
    href: '#',
  },
  {
    title: 'Terapia Grupal',
    desc:
      'Únete a un espacio cálido, de apoyo y crecimiento compartido, donde podrás conectarte con otras personas mientras exploras temas comunes y aprendes nuevas habilidades. Consúltanos para saber qué grupo se adapta mejor a tus necesidades.',
    href: '#',
  },
  {
    title: 'Terapia de Pareja',
    desc:
      'Acompañados por un terapeuta especializado, podréis abordar conflictos, inseguridades, mejorar la comunicación y fortalecer vuestra relación, construyendo un vínculo más sólido y satisfactorio.',
    href: '#',
  },
  {
    title: 'Terapia para Profesionales',
    desc:
      'Supervisión de casos clínicos y acompañamiento para psicólogos y terapeutas. Doble mirada: el caso y lo que moviliza en el profesional.',
    href: '#',
  },
  {
    title: 'Terapia de Familia',
    desc:
      'Un espacio seguro donde cada miembro puede expresarse y ser escuchado. Trabajamos para fortalecer lazos, mejorar la comunicación y encontrar soluciones constructivas.',
    href: '#',
  },
  {
    title: 'Terapia Energética',
    desc:
      'Exploramos el equilibrio entre cuerpo, mente y energía con técnicas que acompañan procesos de sanación profunda y transformación personal.',
    href: '#',
  },
]

function HeadIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-12"
      style={{ color: 'var(--e-global-color-df59d2a)' }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M30 28c3.314 0 6-2.686 6-6s-2.686-6-6-6-6 2.686-6 6 2.686 6 6 6z" />
      <path d="M30 24c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z" />
      <path d="M18 36h-4l-2 4H8v-8c-3.314 0-6-2.686-6-6v-2c0-9.389 7.611-17 17-17h4c9.389 0 17 7.611 17 17v2c0 6.627-5.373 12-12 12" />
    </svg>
  )
}

export default function Services() {
  return (
    <section
      id="terapias"
      className="py-16 md:py-24"
      style={{ backgroundColor: 'var(--section-terapias-bg)' }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2
            className="text-3xl md:text-5xl leading-tight text-white"
            style={{ fontFamily: 'Marcellus, serif' }}
          >
            Aquí encontrarás el camino hacia la calma, el equilibrio y la plenitud
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="rounded-xl border border-white/20 bg-[var(--card-bg)] p-8 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ring-1 ring-black/10">
                <HeadIcon />
              </div>
              <h3
                className="text-2xl text-accent"
                style={{ fontFamily: 'Marcellus, serif' }}
              >
                {s.title}
              </h3>
              <p className="mt-4 text-slate-700">{s.desc}</p>
              <div className="mt-4">
                <a href={s.href} className="font-medium underline text-accent">
                  MÁS INFO
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}


