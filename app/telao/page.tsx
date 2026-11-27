import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import TelaoDisplay from "./TelaoDisplay";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Telão de Oração | Igreja Batista Bethel em Resende",
  description: "Projeção de motivos e pedidos de oração da congregação.",
};

export default async function TelaoIndexPage() {
  // Sem token na URL, o telão só abre para a equipe logada (mesmo acesso de /admin/oracao).
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen h-screen w-screen overflow-hidden bg-[#F8FAFC] text-marinho select-none flex flex-col font-sans">
      <TelaoDisplay />
    </main>
  );
}
