import { Avatar } from "@/components/ui/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import { useUser } from "./userData";

export function AppSidebar() {

 const { user, loading } = useUser();

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (!user) {
        return <div>Usuário não autenticado.</div>;
    }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex flex-col gap-1">
          <span className="text-xl">{user?.name}</span>
          <span className="text-xs">{user?.email}</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup />
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}