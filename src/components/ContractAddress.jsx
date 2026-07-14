import { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'

const CONTRACT_ADDRESS =
  import.meta.env.VITE_CONTRACT_ADDRESS ||
  'So11111111111111111111111111111111111111112'

const EXPLORER_URL =
  import.meta.env.VITE_CONTRACT_EXPLORER_URL ||
  `https://solscan.io/token/${CONTRACT_ADDRESS}`

function shorten(address) {
  if (!address || address.length < 12) return address
  return `${address.slice(0, 6)}...${address.slice(-6)}`
}

export default function ContractAddress() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      id="buy"
      aria-label="Contract address"
      className="relative overflow-hidden bg-black px-5 py-14 sm:px-8 sm:py-16 md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(176,16,48,0.16)_0%,transparent_55%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(204,255,0,0.06)_0%,transparent_45%)]"
      />

      <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="font-sans text-[0.7rem] font-semibold tracking-[0.28em] text-bankroll-gold uppercase sm:text-xs">
          Official contract
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Contract{' '}
          <span className="text-bankroll-green [text-shadow:0_0_24px_rgba(204,255,0,0.35)]">
            Address
          </span>
        </h2>
        <p className="mt-3 max-w-md font-sans text-sm text-white/60 sm:text-base">
          Always verify the CA before you buy. Copy it once — dial it forever.
        </p>

        <div className="mt-8 w-full rounded-2xl border border-bankroll-gold/35 bg-black/70 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md sm:p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3">
            <div className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/80 px-4 py-3 text-left">
              <p className="font-sans text-[0.65rem] tracking-[0.18em] text-white/40 uppercase">
                CA
              </p>
              <p className="mt-1 truncate font-mono text-sm text-white sm:text-base md:text-lg">
                <span className="sm:hidden">{shorten(CONTRACT_ADDRESS)}</span>
                <span className="hidden break-all sm:inline">{CONTRACT_ADDRESS}</span>
              </p>
            </div>

            <div className="flex shrink-0 gap-2 sm:flex-col md:flex-row">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-bankroll-gold/60 bg-gradient-to-b from-[#2a2114] to-black px-4 py-3 font-sans text-xs font-semibold tracking-wide text-bankroll-gold uppercase transition hover:border-bankroll-gold hover:text-[#e8c87f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bankroll-gold sm:flex-none"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-bankroll-green" strokeWidth={2.5} aria-hidden />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" strokeWidth={2.25} aria-hidden />
                    Copy CA
                  </>
                )}
              </button>

              <a
                href={EXPLORER_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 font-sans text-xs font-semibold tracking-wide text-white/85 uppercase transition hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bankroll-gold sm:flex-none"
              >
                <ExternalLink className="size-4" strokeWidth={2.25} aria-hidden />
                Explorer
              </a>
            </div>
          </div>
        </div>

        <p className="mt-4 font-sans text-[0.7rem] tracking-wide text-white/40 sm:text-xs">
          Network: Robinhood · Token: $BANKROLL
        </p>
      </div>
    </section>
  )
}
