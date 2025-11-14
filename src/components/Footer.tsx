export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-600">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p>&copy; {new Date().getFullYear()} Verónica Lucero · Psicóloga</p>
          <div className="flex items-center gap-6">
            <a href="#contacto" className="hover:text-slate-800">Contacto</a>
            <a href="#" className="hover:text-slate-800">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  )
}


