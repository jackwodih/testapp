import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { ProjectCard } from '@/components/project-card';
import { mockProjects } from '@/lib/data';
import { 
  FolderKanban, 
  LineChart, 
  CalendarClock, 
  Settings,
  LogOut,
  UserCircle
} from 'lucide-react';
import Link from 'next/link';

function TestAutomateIcon() {
  return (
    <div className="flex items-center justify-center bg-primary rounded-md h-8 w-8 text-primary-foreground font-bold text-lg">
      TA
    </div>
  );
}

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="flex items-center gap-2 p-4 border-b border-sidebar-border">
          <TestAutomateIcon />
          <h2 className="text-lg font-semibold text-sidebar-foreground font-headline">
            TestAutomate
          </h2>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive tooltip="Projets">
                <Link href="/">
                  <FolderKanban />
                  <span>Projets</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Rapports">
                <Link href="#">
                  <LineChart />
                  <span>Rapports</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Planification">
                <Link href="#">
                  <CalendarClock />
                  <span>Planification</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip="Paramètres">
                <Link href="#">
                  <Settings />
                  <span>Paramètres</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2 border-t border-sidebar-border">
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Profil">
                  <UserCircle />
                  <span>Jean Dupont</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip="Déconnexion">
                  <LogOut />
                  <span>Déconnexion</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset>
        <DashboardHeader title="Projets" />
        <main className="p-4 sm:p-6 lg:p-8 bg-background">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {mockProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
