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
import { getTasksDates, getOrCreateDailyTask, getCustomTasks } from "@/lib/tasks";
import { connection } from "next/server";

async function TaskList() {
  await connection();

  const userId = 1;
  const date = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  await getOrCreateDailyTask(userId, date);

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

async function CustomTaskList() {
  await connection();

  const userId = 1;
  const customTasks = await getCustomTasks(userId);

  return (
    <SidebarMenu className="text-gray-500">
      {customTasks.map((ct) => (
        <SidebarMenuItem key={ct.id}>
          <SidebarMenuButton render={<Link href={`/tasks/notes/${ct.id}`} />}>
            {ct.details}
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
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
          <SidebarGroupLabel className="font-semibold">Daily Tasks</SidebarGroupLabel>
          <SidebarGroupContent>
            <Suspense fallback={<p className="px-2 text-sm text-muted-foreground">Loading tasks...</p>}>
              <TaskList />
            </Suspense>
          </SidebarGroupContent>
          <SidebarGroupLabel className="font-semibold">Tasks</SidebarGroupLabel>
          <SidebarGroupContent>
            <Suspense fallback={<p>Loading tasks...</p>}>
              <CustomTaskList />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  );
}