export default function About() {
  return (
    <section id="sobre-mi" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
              Sobre mí
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Soy la Lic. Verónica Lucero, psicóloga. Trabajo desde un enfoque humano,
              empático y basado en evidencia. Acompaño a personas en procesos de cambio,
              autocuidado y crecimiento personal.
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Vivo en Mar del Plata y ofrezco sesiones por videollamada. Si tenés dudas sobre el proceso,
              escribime y con gusto te orientaré.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-[4/5] w-full rounded-2xl bg-slate-200/60 ring-1 ring-inset ring-slate-300" />
          </div>
        </div>
      </div>
    </section>
  )
}


