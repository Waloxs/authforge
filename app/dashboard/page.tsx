"use client";

import { AppSidebar } from "../common/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { useUser } from "../common/userData";



export default function Dashboard() {

   const { user, loading } = useUser();

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return <div>Usuário não autenticado.</div>;
    }

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarTrigger />
      <div className="w-full flex justify-center items-center">
        <span className="text-5xl font-poppins">
          Seja bem-vindo {user?.name}
        </span>
      </div>
    </SidebarProvider>
  );
}
