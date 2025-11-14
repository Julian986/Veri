export default function TopBar() {
  return (
    <div className="border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-2">
          <h1 className="m-0 text-[13px] leading-[13px] text-slate-400 font-normal">
            Psicóloga en Mar del Plata · Sesiones por videollamada
          </h1>
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="https://www.instagram.com/snpsicologia_tgn/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-8 w-8 items-center justify-center text-white rounded-[10%] hover:opacity-90 transition"
              style={{ background: 'linear-gradient(45deg,#F58529,#DD2A7B,#8134AF,#515BD4)' }}
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="#ffffff" strokeWidth="2" />
                <circle cx="12" cy="12" r="4" fill="none" stroke="#ffffff" strokeWidth="2" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="#ffffff" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/people/SN-Psicologia/100063684915634/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-8 w-8 items-center justify-center text-white rounded-[10%] bg-[#3b5998] hover:opacity-90 transition"
            >
              <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor">
                <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}


