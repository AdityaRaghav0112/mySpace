import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Suspense } from "react";
import { getTasksDates } from "@/lib/tasks";

async function TaskList() {
  const userId = 1;
  const tasks = await getTasksDates(userId);

  return (
    <SidebarMenu className="text-gray-500">
      {tasks.map((task) => (
        <SidebarMenuItem key={task.task_date}>
          <SidebarMenuButton render={<Link href={`/tasks/${task.task_date}`}></Link>}>
            {task.task_date}
          </SidebarMenuButton>

        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  )
}


export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="p-4 font-semibold">MySpace</SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<Link href="/" />}>
                  Home
                </SidebarMenuButton>
                <SidebarMenuButton render={<Link href="/users" />}>
                  Users
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel className="font-semibold">Tasks</SidebarGroupLabel>
          <SidebarGroupContent>
            <Suspense fallback={<p className="px-2 text-sm text-muted-foreground">Loading tasks...</p>}>
              <TaskList />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}