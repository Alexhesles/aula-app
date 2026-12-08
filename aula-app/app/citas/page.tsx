import { redirect } from "next/navigation";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth/get-user";
import { createClient } from "@/lib/supabase/server";
import { EmptyState } from "@/components/ui/empty-state";
import { CitasClient, type Cita } from "./citas-client";

export const metadata = { title: "Citas" };

export default async function CitasPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const supabase = await createClient();
  const { data } = await supabase.rpc("my_appointments");
  const citas = ((data as Cita[] | null) ?? []);

  const back =
    user.role === "director" ? "/dashboard" :
    user.role === "supervisor" ? "/zona" :
    user.role === "padre" ? "/familia" : "/inicio";

  return (
    <main className="mx-auto max-w-2xl px-5 pt-6 pb-24 md:pt-10">
      <Link href={back} className="text-sm text-ink-soft">← Volver</Link>
      <h1 className="mb-1 mt-2 font-display text-2xl font-extrabold text-ink">Citas</h1>
      <p className="mb-5 text-sm text-ink-soft">
        {user.role === "padre"
          ? "Las citas que has pedido a la escuela y su respuesta."
          : "Solicitudes de cita de las familias. Acepta, rechaza o márcala como realizada."}
      </p>
      {citas.length === 0 ? (
        <EmptyState
          title="Sin citas"
          description={user.role === "padre"
            ? "Pide una cita desde la ficha de tu hijo."
            : "Aquí verás las citas que te soliciten."}
        />
      ) : (
        <CitasClient initial={citas} />
      )}
    </main>
  );
}
