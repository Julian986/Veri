import { useEffect, useState } from 'react'

export default function Hero() {
  const [heroImageSrc, setHeroImageSrc] = useState<string | null>(null)
  const [imageAspect, setImageAspect] = useState<string | null>(null)

  useEffect(() => {
    let isMounted = true
    const candidates = ['https://res.cloudinary.com/dzoupwn0e/image/upload/v1763082172/Foto_perfil_4_nbqbhs.webp']
    const tryLoad = async () => {
      for (const url of candidates) {
        const ok = await new Promise<boolean>((resolve) => {
          const img = new Image()
          img.onload = () => resolve(true)
          img.onerror = () => resolve(false)
          img.src = url
        })
        if (ok) {
          if (isMounted) {
            setHeroImageSrc(url)
            // calcular aspect-ratio natural para evitar espacios en blanco o recortes excesivos
            const probe = new Image()
            probe.onload = () => {
              if (!isMounted) return
              if (probe.naturalWidth && probe.naturalHeight) {
                setImageAspect(`${probe.naturalWidth} / ${probe.naturalHeight}`)
              }
            }
            probe.src = url
          }
          break
        }
      }
    }
    tryLoad()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section id="inicio" className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="py-14 md:py-20">
            <div className="text-[15px] text-slate-800">Sesiones por videollamada</div>
            <div className="my-3 h-px w-16 bg-slate-900" />
            <h2 className="font-['Marcellus'] text-3xl md:text-4xl text-slate-900">
              Psicoterapia online para tu bienestar emocional
            </h2>
            <p className="mt-4 text-slate-700 leading-relaxed">
              Acompañamiento cercano y basado en evidencia para transitar ansiedad, duelos y desafíos
              vinculares. Sesiones por videollamada, estés donde estés.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-white text-sm font-semibold hover:opacity-90 active:opacity-95 transition btn-primary"
              >
                PEDIR CITA
              </a>
            </div>
          </div>
          <div className="relative py-10">
            <div
              className="relative mx-auto w-full max-w-[800px] overflow-hidden rounded-xl ring-1 ring-slate-300"
              style={{ aspectRatio: imageAspect ?? '4 / 3' }}
            >
              {heroImageSrc ? (
                <img
                  src={heroImageSrc}
                  alt="Foto de portada"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full bg-slate-200" />
              )}
            </div>
            <div className="pointer-events-none absolute -top-10 -right-6 hidden h-24 w-24 rotate-45 rounded bg-slate-100 ring-1 ring-slate-200 md:block" />
            <div className="pointer-events-none absolute -bottom-16 -right-10 hidden h-28 w-28 -rotate-45 rounded bg-slate-100 ring-1 ring-slate-200 md:block" />
            <div className="pointer-events-none absolute top-24 -left-10 hidden h-20 w-20 rotate-45 rounded bg-slate-100 ring-1 ring-slate-200 md:block" />
          </div>
        </div>
      </div>
    </section>
  )
}


