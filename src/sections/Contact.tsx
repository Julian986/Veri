export default function Contact() {
  return (
    <section id="contacto" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            Contacto y turnos
          </h2>
          <p className="mt-4 text-slate-600">
            Escribime para coordinar un primer encuentro por videollamada o hacer consultas.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <form
            className="rounded-2xl border border-slate-200 p-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700">Nombre</label>
                <input className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Email</label>
                <input type="email" className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700">Mensaje</label>
                <textarea className="mt-1 h-28 w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400" />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-white font-medium hover:opacity-90 transition btn-primary"
              >
                Enviar
              </button>
            </div>
          </form>
          <div className="rounded-2xl border border-slate-200 p-6">
            <div className="space-y-3 text-slate-700">
              <p><span className="font-semibold">Email:</span> contacto@veronicalucero.com</p>
              <p><span className="font-semibold">Teléfono:</span> +54 9 11 0000 0000</p>
              <p><span className="font-semibold">Modalidad:</span> Videollamada (online)</p>
            </div>
            <div className="mt-6 aspect-video w-full rounded-lg bg-slate-200/60 ring-1 ring-inset ring-slate-300" />
          </div>
        </div>
      </div>
    </section>
  )
}


