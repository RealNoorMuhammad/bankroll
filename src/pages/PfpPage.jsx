import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { Sparkles, UserRound } from 'lucide-react'
import Footer from '../components/Footer'

export default function PfpPage() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current?.children || [], {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <>
      <section
        ref={sectionRef}
        className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pt-28 pb-20 sm:px-8 sm:pt-32 sm:pb-24"
        style={{
          background:
            'linear-gradient(165deg, #050505 0%, #140308 38%, #0a0204 70%, #050505 100%)',
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(176,16,48,0.35)_0%,transparent_52%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(204,255,0,0.08)_0%,transparent_45%)]"
        />

        <div
          ref={contentRef}
          className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-bankroll-gold/40 bg-black/55 px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="size-3.5 text-bankroll-green" strokeWidth={2} aria-hidden />
            <span className="font-sans text-[0.65rem] font-semibold tracking-[0.22em] text-bankroll-gold uppercase">
              PFP studio
            </span>
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#ff4d67] opacity-70" />
              <span className="relative size-2 rounded-full bg-[#ff4d67]" />
            </span>
          </div>

          <div className="mt-8 flex size-28 items-center justify-center rounded-full border border-bankroll-gold/40 bg-black/50 shadow-[0_0_40px_rgba(176,16,48,0.35)] sm:size-32">
            <UserRound className="size-12 text-bankroll-gold/80 sm:size-14" strokeWidth={1.5} aria-hidden />
          </div>

          <h1 className="mt-8 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            PFP{' '}
            <span className="text-bankroll-green [text-shadow:0_0_28px_rgba(204,255,0,0.4)]">
              under development
            </span>
          </h1>
          <p className="mt-4 max-w-md font-display text-lg text-white/65 italic sm:text-xl">
            The outlaw portraits are still being minted in the vault. Check back when the line lights up.
          </p>

          <div className="mt-10 grid w-full max-w-md grid-cols-3 gap-3 sm:gap-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="aspect-square rounded-2xl border border-bankroll-gold/25 bg-gradient-to-b from-[#2b0812]/80 to-black/70"
              >
                <div className="flex h-full items-center justify-center">
                  <span className="size-3 rotate-45 bg-[#ff2d4a] shadow-[0_0_12px_rgba(255,45,74,0.7)]" />
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/"
            className="btn-ruby-diamond mt-10 px-6 py-3.5 font-sans text-sm"
          >
            Back to hotline
          </Link>
        </div>
      </section>
      <Footer />
    </>
  )
}
