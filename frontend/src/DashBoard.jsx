import { AppSidebar } from "@/components/app-sidebar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import NewTask from "./components/NewTask";
import { Separator } from "@/components/ui/separator";

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useState } from "react";
import CompletedTasks from "./components/CompletedTasks";
import Insights from "./components/Insights";
import Settings from "./components/Settings";

export default function DashBoard() {
  const [activeSession, setActiveSession] = useState("");
  console.log(activeSession);
  const renderContent = () => {
    switch (activeSession) {
      case "New Task":
        return <NewTask />;
      case "Completed Tasks":
        return <CompletedTasks />;
      case "Insights":
        return <Insights />;
      case "Settings":
        return <Settings />;
      default:
        return <NewTask />;
    }
  };
  return (
    <SidebarProvider>
      <AppSidebar setActiveSession={setActiveSession} />
      <SidebarInset>
        <header className=" flex justify-between h-16 shrink-0 items-center gap-2 border-b px-5   ">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
        </header>

        <div className="h-full">{renderContent()}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
