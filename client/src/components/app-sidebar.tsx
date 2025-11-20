import { Network, Globe, Layers, Server, BookOpen, Home } from "lucide-react";
import { Link, useLocation } from "wouter";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "TCP & UDP Protocols",
    url: "/tcp-udp",
    icon: Network,
  },
  {
    title: "Congestion Control",
    url: "/congestion-control",
    icon: Layers,
  },
  {
    title: "Reverse Proxy",
    url: "/reverse-proxy",
    icon: Server,
  },
  {
    title: "Network Flow",
    url: "/network-flow",
    icon: Globe,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-6 border-b">
        <Link href="/" data-testid="link-home-logo">
          <div className="flex items-center gap-3 hover-elevate active-elevate-2 rounded-md p-2 -m-2 cursor-pointer">
            <div className="flex items-center justify-center w-9 h-9 rounded-md bg-primary text-primary-foreground">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold" data-testid="text-app-title">NetLearn</h1>
              <p className="text-xs text-muted-foreground">Master Networking</p>
            </div>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Learning Modules</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`link-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Resources</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-testid="link-all-lessons">
                  <a href="#">
                    <BookOpen className="w-4 h-4" />
                    <span>All Lessons</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
