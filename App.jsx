import { useRef, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, RoundedBox } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import { Rocket, Cube, Sparkles, MousePointerClick, ChevronRight, Phone, Mail, Grid3X3, Zap, Shield } from "lucide-react";

function FloatingCard() {
  const ref = useRef();
  useEffect(() => {
    let t = 0;
    const id = setInterval(() => {
      t += 0.02;
      if (!ref.current) return;
      ref.current.rotation.x = Math.sin(t) * 0.15;
      ref.current.rotation.y = Math.cos(t) * 0.25;
      ref.current.position.y = Math.sin(t * 1.2) * 0.05;
    }, 16);
    return () => clearInterval(id);
  }, []);
  return (
    <group ref={ref}>
      <RoundedBox args={[2.8, 1.7, 0.12]} radius={0.1} smoothness={6}>
        <meshStandardMaterial color="#0b1220" metalness={0.4} roughness={0.2} emissive="#0b1220"/>
      </RoundedBox>
      <RoundedBox position={[0, 0.25, 0.08]} args={[2.2, 0.25, 0.02]} radius={0.05}>
        <meshStandardMaterial color="#0f1b35" emissive="#0a1c3f" emissiveIntensity={0.5} />
      </RoundedBox>
      <RoundedBox position={[-0.6, -0.15, 0.08]} args={[0.9, 0.35, 0.02]} radius={0.05}>
        <meshStandardMaterial color="#0f1b35" emissive="#0a1c3f" emissiveIntensity={0.5} />
      </RoundedBox>
      <RoundedBox position={[0.7, -0.15, 0.08]} args={[1.1, 0.35, 0.02]} radius={0.05}>
        <meshStandardMaterial color="#0f1b35" emissive="#0a1c3f" emissiveIntensity={0.5} />
      </RoundedBox>
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 50 }} className="absolute inset-0">
      <color attach="background" args={[0, 0, 0]} />
      <ambientLight intensity={0.6} />
      <pointLight intensity={1.6} position={[3, 3, 4]} color="#4ea3ff" />
      <pointLight intensity={1.2} position={[-3, -1, 3]} color="#7c3bff" />
      <FloatingCard />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.4} />
    </Canvas>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const glow = useTransform(scrollYProgress, [0, 0.4], [0, 1]);
  const yHero = useTransform(scrollYProgress, [0, 0.6], [0, -80]);
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen text-slate-100 bg-[radial-gradient(1200px_600px_at_70%_-10%,rgba(78,163,255,0.15),rgba(0,0,0,0)),radial-gradient(800px_400px_at_20%_10%,rgba(124,59,255,0.12),rgba(0,0,0,0)),#070b12]">
      <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur bg-black/40">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl grid place-items-center bg-white text-black font-bold">GZ</div>
            <span className="font-semibold tracking-wide">GenZ — Studios</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-slate-300">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#process" className="hover:text-white">Méthode</a>
            <a href="#portfolio" className="hover:text-white">Portfolio</a>
            <a href="#tarifs" className="hover:text-white">Tarifs</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a href="#contact" className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl bg-white text-black hover:opacity-90">
            <Phone className="w-4 h-4"/> Devis rapide
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Scene />
          <motion.div style={{ opacity: glow }} className="absolute -inset-24 blur-3xl bg-[conic-gradient(from_180deg_at_50%_50%,rgba(78,163,255,0.25),rgba(124,59,255,0.25),transparent_70%)]" />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 pt-24 pb-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div style={{ y: yHero }}>
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              Créons votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-violet-400">univers web immersif</span>
            </h1>
            <p className="mt-4 text-slate-300 md:text-lg max-w-xl">
              Sites vitrines modernes ou expériences <strong>3D/WebGL</strong> avec interactions. Basés à Sanary‑sur‑Mer · Toulon.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#portfolio" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-black hover:opacity-90">
                Voir des démos <ChevronRight className="w-4 h-4" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 hover:bg-white/10">
                Parler de votre projet
              </a>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2"><Zap className="w-4 h-4"/> Performant</div>
              <div className="flex items-center gap-2"><Shield className="w-4 h-4"/> Sécurisé</div>
              <div className="flex items-center gap-2"><Grid3X3 className="w-4 h-4"/> Responsive</div>
            </div>
          </motion.div>
          <div className="h-[380px] md:h-[520px]"/>
        </div>
      </section>

      <section id="services" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-bold">Ce que nous proposons</h2>
        <p className="mt-2 text-slate-300">Du site vitrine rapide à l'expérience 3D immersive.</p>
        <div className="grid md:grid-cols-4 gap-6 mt-8">
          {[
            { icon: <Rocket className="w-5 h-5"/>, title: "Site vitrine pro", desc: "Pages rapides, mobile first, SEO local." },
            { icon: <Cube className="w-5 h-5"/>, title: "Site immersif (3D)", desc: "Three.js / Spline / shaders légers." },
            { icon: <Sparkles className="w-5 h-5"/>, title: "Animations", desc: "Micro‑interactions, scrollytelling, parallax." },
            { icon: <MousePointerClick className="w-5 h-5"/>, title: "Conversion & SEO", desc: "Structure claire, tracking & formulaires." },
          ].map((f, i) => (
            <motion.div key={i} initial={{opacity:0, y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.05*i}}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10">
              <div className="h-10 w-10 rounded-xl bg-white text-black grid place-items-center mb-3">{f.icon}</div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-slate-300 mt-1">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="process" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-bold">Méthode</h2>
        <div className="grid md:grid-cols-4 gap-6 mt-8">
          {[
            { n: 1, t: "Brief & vision", d: "15–20 min pour comprendre vos objectifs." },
            { n: 2, t: "Maquette", d: "Prototype + direction artistique." },
            { n: 3, t: "Prod.", d: "Dev, perf, accessibilité, SEO on‑page." },
            { n: 4, t: "Lancement", d: "MCO + optimisation continue." },
          ].map(s => (
            <div key={s.n} className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="text-5xl font-black text-white/10 leading-none">{s.n}</div>
              <h3 className="mt-2 font-semibold">{s.t}</h3>
              <p className="text-sm text-slate-300 mt-1">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="portfolio" className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Portfolio – Concepts immersifs</h2>
            <p className="mt-2 text-slate-300">Exemples fictifs pour illustrer styles & techniques.</p>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-sm px-4 py-2 rounded-xl border border-white/15 hover:bg-white/10">
            Demander une démo <ChevronRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {["Neo Café", "Dentiste Lumière", "Villa Azur Immo"].map((name, i) => (
            <a key={i} href="#" className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
              <div className="aspect-[16/10]">
                <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-violet-500/10 group-hover:opacity-80" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div className="text-xs px-2 py-1 rounded-full bg-white/20 w-fit border border-white/30">Concept</div>
                  <div>
                    <h3 className="text-lg font-semibold">{name}</h3>
                    <p className="text-sm text-slate-300">Maquette immersive</p>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-3">Transparence : ces projets sont des <strong>concepts</strong> destinés à montrer la qualité et les styles possibles.</p>
      </section>

      <section id="tarifs" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-2xl md:text-3xl font-bold">Tarifs</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {[
            { name: "Starter", price: "690€", items: ["One‑page élégante", "Formulaire", "SEO on‑page", "Mise en ligne"] },
            { name: "Immersif", price: "1490€", items: ["3–5 sections 3D légère", "Interactions & story‑scroll", "Perf mobile", "Suivi 30 jours"] },
            { name: "Pro", price: "2290€", items: ["UX sur‑mesure", "3D avancée", "Optimisation analytics", "Suivi 60 jours"] },
          ].map((p, i) => (
            <div key={i} className="rounded-3xl bg-white/5 border border-white/10 p-6">
              <div className="text-sm uppercase tracking-wide text-slate-300">{p.name}</div>
              <div className="mt-2 text-3xl font-bold">{p.price}</div>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                {p.items.map((it, idx) => (
                  <li key={idx} className="flex items-start gap-2">• {it}</li>
                ))}
              </ul>
              <a href="#contact" className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white text-black hover:opacity-90">
                Choisir {p.name}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Parlons de votre projet</h2>
            <p className="mt-2 text-slate-300">Décrivez vos objectifs, nous revenons avec une proposition claire et un tarif fixe.</p>
            <div className="mt-4 flex flex-col gap-2 text-sm text-slate-300">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> 06 12 34 56 78</div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> contact@genz.studio</div>
            </div>
          </div>
          <form onSubmit={(e)=>{e.preventDefault();setSent(true);}} className="bg-white/5 border border-white/10 rounded-3xl p-6">
            {!sent ? (
              <>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm">Prénom</label>
                    <input required className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2" />
                  </div>
                  <div>
                    <label className="text-sm">Email</label>
                    <input type="email" required className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2" />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-sm">Votre besoin</label>
                  <textarea rows={5} required className="mt-1 w-full rounded-lg bg-black/40 border border-white/10 px-3 py-2" placeholder="Ex : site vitrine 4 sections, prise de RDV, animation 3D légère…" />
                </div>
                <button type="submit" className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black">
                  Envoyer la demande <ChevronRight className="w-4 h-4" />
                </button>
                <p className="mt-3 text-xs text-slate-400">En soumettant, vous acceptez la politique de confidentialité.</p>
              </>
            ) : (
              <div className="text-sm p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30">Merci ! (démo) — Remplacez ce formulaire par Tally, Typeform ou Netlify Forms.</div>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-slate-400 grid md:grid-cols-3 gap-6">
          <div>
            <div className="font-semibold text-slate-200">GenZ — Studios</div>
            <p className="mt-1">Sanary‑sur‑Mer · Toulon · La Seyne · Six‑Fours</p>
          </div>
          <div>
            <div className="font-semibold text-slate-200">Ressources</div>
            <ul className="mt-1 space-y-1">
              <li><a className="hover:underline" href="#portfolio">Portfolio</a></li>
              <li><a className="hover:underline" href="#tarifs">Tarifs</a></li>
              <li><a className="hover:underline" href="#services">Services</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-slate-200">Mentions</div>
            <p className="mt-1">SIREN 000 000 000 – Entreprise individuelle · Hébergement : Vercel/Netlify</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
