"use client";
import { useState, useTransition } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/pill";

export interface Cita {
  id: string;
  subject: string;
  proposed_at: string | null;
  status: "solicitada" | "aceptada" | "rechazada" | "realizada";
  note: string | null;
  created_at: string;
  i_am_target: boolean;
  requester_name: string | null;
  target_name: string | null;
  student_name: string | null;
}

const STATUS: Record<Cita["status"], { label: string; tone: "gold" | "green" | "red" | "muted" }> = {
  solicitada: { label: "Pendiente", tone: "gold" },
  aceptada: { label: "Aceptada", tone: "green" },
  rechazada: { label: "Rechazada", tone: "red" },
  realizada: { label: "Realizada", tone: "muted" },
};

function fecha(iso: string | null) {
  if (!iso) return "Sin fecha propuesta";
  return new Date(iso).toLocaleString("es-MX", {
    weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit",
  });
}

export function CitasClient({ initial }: { initial: Cita[] }) {
  const [items, setItems] = useState(initial);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function respond(id: string, status: Cita["status"]) {
    const prev = items;
    setError(null);
    setItems((p) => p.map((c) => (c.id === id ? { ...c, status } : c)));
    startTransition(async () => {
      const supabase = createClient();
      const { error } = await supabase.rpc("respond_appointment", { p_id: id, p_status: status });
      if (error) { setItems(prev); setError("No se pudo guardar. Intenta de nuevo."); }
    });
  }

  return (
    <div className="space-y-2">
      {error && <p className="text-sm font-semibold text-red">{error}</p>}
      {items.map((c) => {
        const s = STATUS[c.status] ?? STATUS.solicitada;
        const who = c.i_am_target ? c.requester_name : c.target_name;
        return (
          <Card key={c.id} className="space-y-2">
            <div className="flex items-center gap-2">
              <Pill tone={s.tone}>{s.label}</Pill>
              <span className="ml-auto text-xs text-muted">{fecha(c.proposed_at)}</span>
            </div>
            <p className="font-display font-bold text-ink">{c.subject}</p>
            <p className="text-sm text-ink-soft">
              {c.i_am_target ? "Solicita: " : "Con: "}
              <strong>{who ?? "—"}</strong>
              {c.student_name ? ` · Alumno: ${c.student_name}` : ""}
            </p>
            {c.i_am_target && c.status === "solicitada" && (
              <div className="flex justify-end gap-2 pt-1">
                <button onClick={() => respond(c.id, "rechazada")} disabled={pending}
                  className="rounded-btn px-3 py-1.5 text-sm font-semibold text-red">Rechazar</button>
                <button onClick={() => respond(c.id, "aceptada")} disabled={pending}
                  className="rounded-btn bg-indigo px-3 py-1.5 text-sm font-semibold text-white">Aceptar</button>
              </div>
            )}
            {c.i_am_target && c.status === "aceptada" && (
              <div className="flex justify-end pt-1">
                <button onClick={() => respond(c.id, "realizada")} disabled={pending}
                  className="rounded-btn px-3 py-1.5 text-sm font-semibold text-indigo">Marcar como realizada</button>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
