import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/ui/pill";

export const metadata = {
  title: "Aula para escuelas",
  description: "Asistencia, bitácora, plan SEP, citas y avisos a familias en una sola app para tu escuela.",
};

// Correo de contacto comercial: define NEXT_PUBLIC_CONTACT_EMAIL en Vercel.
// Sin él, el botón lleva al registro.
const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
const CTA_HREF = CONTACT
  ? `mailto:${CONTACT}?subject=${encodeURIComponent("Quiero Aula para mi escuela")}`
  : "/login";

const ROLES = [
  { t: "Dirección", d: "Ve asistencia e incidencias de toda la escuela, revisa la bitácora y recibe alertas de tus maestros al momento." },
  { t: "Maestros", d: "Pasan lista en segundos (también sin señal), registran logros e incidentes con foto y llevan su avance del plan SEP." },
  { t: "Familias", d: "Se vinculan con un código, ven avisos y tareas de su hijo y piden citas sin llamar a la escuela." },
  { t: "Supervisión", d: "Panorama de las escuelas de la zona y notas de visita, sin pedir reportes en Excel." },
];

const PASOS = [
  { n: "1", t: "Llamada de 20 minutos", d: "Vemos cómo trabaja tu escuela hoy y qué te quita más tiempo." },
  { n: "2", t: "Alta en un día", d: "Cargamos grupos, maestros y alumnos por ti. Tú solo compartes el código con las familias." },
  { n: "3", t: "Un mes de piloto", d: "Lo usa tu colectivo completo y al final decides si se quedan." },
];

export default function ParaEscuelasPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-5xl flex-col px-6">
      <header className="flex items-center justify-between py-6">
        <Link href="/" className="font-display text-xl font-extrabold text-indigo">Aula</Link>
        <Link href="/login"><Button variant="ghost" size="sm">Entrar</Button></Link>
      </header>

      <section className="py-12 text-center">
        <Pill tone="indigo">Para directoras y directores</Pill>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
          Toda tu escuela en una app que sí usan
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
          Asistencia, bitácora, plan SEP, citas y avisos a familias. Hecha en México, para escuelas que siguen la NEM.
        </p>
        <div className="mt-8 flex justify-center">
          <a href={CTA_HREF}>
            <Button size="lg">{CONTACT ? "Agendar una llamada" : "Comenzar piloto"}</Button>
          </a>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {ROLES.map((r) => (
          <div key={r.t} className="rounded-card border border-border bg-surface p-5 shadow-card">
            <h3 className="font-display font-bold text-ink">{r.t}</h3>
            <p className="mt-1 text-sm text-ink-soft">{r.d}</p>
          </div>
        ))}
      </section>

      <section className="py-14">
        <h2 className="text-center font-display text-2xl font-extrabold text-ink">Cómo empezamos</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {PASOS.map((p) => (
            <div key={p.n} className="rounded-card border border-border bg-surface p-5 shadow-card">
              <span className="font-display text-3xl font-extrabold text-indigo">{p.n}</span>
              <h3 className="mt-2 font-display font-bold text-ink">{p.t}</h3>
              <p className="mt-1 text-sm text-ink-soft">{p.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          Datos de alumnos protegidos con acceso por rol. Lee nuestro <Link href="/privacidad" className="underline">aviso de privacidad</Link>.
        </p>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border py-6 text-sm text-muted">
        <span>© {new Date().getFullYear()} Aula</span>
        <nav className="flex gap-4">
          <Link href="/privacidad" className="hover:text-ink-soft">Privacidad</Link>
          <Link href="/terminos" className="hover:text-ink-soft">Términos</Link>
        </nav>
      </footer>
    </main>
  );
}
