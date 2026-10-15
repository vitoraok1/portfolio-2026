import { useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import * as c from './content'

const ease = [0.22, 1, 0.36, 1] as const

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

const Label = ({ children, muted = false }: { children: ReactNode; muted?: boolean }) => (
  <span className={`text-[11px] uppercase tracking-wider ${muted ? 'text-muted' : ''}`}>[ {children} ]</span>
)

const links = [
  { label: 'SERVICES', href: '#services' },
  { label: 'WORKS', href: '#works' },
  { label: 'CONTACT', href: '#contact' },
]

function NavGrid({ className = '' }: { className?: string }) {
  return (
    <nav className={`grid grid-cols-3 border-ink/40 text-[11px] ${className}`}>
      {links.map((l, i) => (
        <a key={l.href} href={l.href} className={`py-4 text-center hover:opacity-50 transition-opacity ${i ? 'border-l border-ink/40' : ''}`}>
          {l.label}
        </a>
      ))}
    </nav>
  )
}

function Hero() {
  const [i, setI] = useState(0)
  const next = () => setI(v => (v + 1) % c.slides.length)
  useEffect(() => {
    const t = setTimeout(next, 4000)
    return () => clearTimeout(t)
  }, [i])
  const s = c.slides[i]

  return (
    <header>
      <NavGrid className="border-b" />
      <motion.h1
        className="text-center font-normal leading-[1.05] tracking-[-0.05em] text-[clamp(3rem,15vw,15rem)] py-[2vw] whitespace-nowrap"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease }}
      >
        {c.name}
      </motion.h1>
      <motion.div
        className="relative overflow-hidden aspect-[4/5] md:aspect-[16/9]"
        animate={{ backgroundColor: s.color }}
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        whileInView={{ clipPath: 'inset(0 0 0 0%)' }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      >
        <AnimatePresence mode="popLayout">
          <motion.img
            key={s.image}
            src={s.image}
            alt={s.title}
            className="absolute inset-0 size-full object-cover mix-blend-multiply grayscale"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease }}
          />
        </AnimatePresence>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 [writing-mode:vertical-rl] text-white flex gap-3">
          <Label>{c.year}</Label>
          <Label>{s.title}</Label>
        </div>
        <button onClick={next} aria-label="Next slide" className="absolute right-4 bottom-4 text-white text-3xl hover:translate-x-1 transition-transform">
          ›
        </button>
      </motion.div>
    </header>
  )
}

function About() {
  return (
    <section className="px-6 py-24 md:py-40 max-w-3xl mx-auto text-center">
      <Reveal>
        <p className="text-2xl md:text-4xl leading-tight tracking-tight">{c.bio}</p>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 flex justify-center gap-6">
        {c.socials.map(s => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:opacity-50 transition-opacity">
            <Label>{s.label}</Label>
          </a>
        ))}
      </Reveal>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="px-6 py-24">
      <Reveal className="text-center text-sm mb-24">Here is how I can help</Reveal>
      <div className="flex flex-col gap-32">
        {c.services.map(s => (
          <div key={s.title} className="relative text-center">
            {/* letra gigante esmaecida atrás do título */}
            <motion.span
              aria-hidden
              className="absolute inset-x-0 -top-[0.35em] text-[30vw] leading-none text-ink/5 select-none pointer-events-none"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease }}
            >
              {s.title[0]}
            </motion.span>
            <h2 className="relative text-[clamp(3rem,12vw,11rem)] leading-none tracking-[-0.05em] font-normal flex justify-center overflow-hidden">
              {[...s.title].map((ch, k) => (
                <motion.span
                  key={k}
                  initial={{ y: '100%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: k * 0.04, ease }}
                >
                  {ch}
                </motion.span>
              ))}
            </h2>
            <Reveal delay={0.3} className="relative mt-6 flex justify-center gap-3 flex-wrap">
              {s.tags.map(t => <Label key={t}>{t}</Label>)}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}

function Marquee() {
  const items = Array.from({ length: 8 })
  return (
    <div className="border-y border-ink/60 overflow-hidden py-4 md:py-6 mt-24">
      <div className="marquee flex w-max">
        {items.map((_, k) => (
          <span key={k} className="flex items-center text-[clamp(3rem,8vw,7rem)] leading-none tracking-[-0.04em] whitespace-nowrap" aria-hidden={k > 0}>
            Works<span className="mx-[0.6em] font-light">✱</span>
          </span>
        ))}
      </div>
    </div>
  )
}

function Works() {
  return (
    <section id="works" className="flex flex-col gap-24 md:gap-40 py-24">
      {c.projects.map((p, k) => (
        <article key={p.name} className={`w-[92%] md:w-[90%] ${k % 2 ? 'ml-auto' : ''}`}>
          <motion.div
            className="overflow-hidden"
            initial={{ opacity: 0.2 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-20% 0px' }}
            transition={{ duration: 1.2, ease }}
          >
            <motion.img
              src={p.image}
              alt={p.name}
              loading="lazy"
              className="w-full aspect-[3/2] object-cover"
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease }}
            />
          </motion.div>
          <Reveal className="px-6 md:px-0 mt-6 grid md:grid-cols-2 gap-4">
            <p className="text-muted max-w-md text-sm leading-relaxed md:order-1 order-2">{p.description}</p>
            <div className="flex gap-3 md:justify-end md:order-2 order-1">
              <Label>{p.name}</Label>
              <Label muted>{p.year}</Label>
            </div>
          </Reveal>
        </article>
      ))}
    </section>
  )
}

function Awards() {
  return (
    <section className="px-6 md:px-16 py-24 md:py-40">
      <Reveal>
        <h2 className="text-[clamp(3rem,10vw,9rem)] leading-none tracking-[-0.05em] font-normal">Awards</h2>
        <p className="mt-6 max-w-md text-muted">{c.awardsIntro}</p>
      </Reveal>
      <ul className="mt-16 border-t border-ink/40">
        {c.awards.map((a, k) => (
          <motion.li
            key={a.name + a.date}
            className="flex flex-wrap justify-between gap-2 py-5 border-b border-ink/40"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: k * 0.05, ease }}
          >
            <span className="text-lg">{a.name}</span>
            <span className="flex gap-3">
              <Label>{a.prize}</Label>
              <Label>{a.date}</Label>
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}

function Contact() {
  const field = 'w-full bg-transparent border border-ink/30 px-4 py-3 outline-none focus:border-ink transition-colors'
  return (
    <section id="contact" className="px-6 py-24 md:py-40 border-b border-ink/40">
      <Reveal className="text-center">
        <p className="text-muted">Have an idea?</p>
        <h2 className="text-[clamp(3rem,10vw,9rem)] leading-none tracking-[-0.05em] font-normal">Let’s talk!</h2>
      </Reveal>
      {/* ponytail: mailto abre o cliente de email; troque por Formspree se quiser envio direto */}
      <Reveal delay={0.15}>
        <form action={`mailto:${c.email}`} method="post" encType="text/plain" className="mt-16 max-w-3xl mx-auto flex flex-col gap-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input name="name" placeholder="Name" required className={field} />
            <input name="email" type="email" placeholder="Email" required className={field} />
          </div>
          <textarea name="message" placeholder="Message" rows={6} required className={field} />
          <button className="bg-btn text-white text-[11px] py-4 hover:opacity-85 transition-opacity">SEND</button>
        </form>
      </Reveal>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <Reveal className="text-center py-24">
        <div className="text-5xl font-light mb-6">✱</div>
        <div className="text-[clamp(2.5rem,8vw,7rem)] leading-none tracking-[-0.05em]">{c.name}</div>
      </Reveal>
      <NavGrid className="border-t" />
      <div className="grid grid-cols-3 border-t border-ink/40 text-center">
        <a href={`mailto:${c.email}`} className="py-4 hover:opacity-50"><Label>HELLO</Label></a>
        <a href={`mailto:${c.email}`} className="py-4 border-l border-ink/40 hover:opacity-50"><Label>@</Label></a>
        <span className="py-4 border-l border-ink/40 flex justify-center gap-2"><Label>©</Label><Label>{c.year}</Label></span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Marquee />
      <Works />
      <Awards />
      <Contact />
      <Footer />
    </>
  )
}
