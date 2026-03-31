import * as React from "react"
import { 
    Layout, 
    Box, 
    Move, 
    Grid, 
    Type, 
    Palette, 
    Sparkles, 
    Zap, 
    Maximize, 
    Layers,
    Image as ImageIcon
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { CSS_PROPERTIES } from "@/lib/css-data"

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  selectedPropertyId: string;
  onSelectProperty: (id: string) => void;
}

export function AppSidebar({ selectedPropertyId, onSelectProperty, ...props }: AppSidebarProps) {
  // Group properties by category
  const categories = CSS_PROPERTIES.reduce((acc, prop) => {
    if (!acc[prop.category]) {
      acc[prop.category] = [];
    }
    acc[prop.category].push(prop);
    return acc;
  }, {} as Record<string, typeof CSS_PROPERTIES>);

  const getIcon = (category: string) => {
    switch (category) {
      case 'Layout': return <Layout className="size-4" />;
      case 'Flexbox': return <Move className="size-4" />;
      case 'Grid': return <Grid className="size-4" />;
      case 'Grid/Flex': return <Maximize className="size-4" />;
      case 'Spacing': return <Layers className="size-4" />;
      case 'Sizing': return <Maximize className="size-4" />;
      case 'Typography': return <Type className="size-4" />;
      case 'Backgrounds': return <Palette className="size-4" />;
      case 'Borders': return <Box className="size-4" />;
      case 'Effects': return <Sparkles className="size-4" />;
      case 'Transitions': return <Zap className="size-4" />;
      case 'Transforms': return <Move className="size-4" />;
      case 'Content': return <ImageIcon className="size-4" />;
      default: return <Layout className="size-4" />;
    }
  };

  return (
    <Sidebar {...props}>
      <SidebarHeader className="border-b px-6 py-4">
        <div className="flex items-center gap-2 font-bold text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-lg">
                <Box className="size-5" />
            </div>
            CSS Visualizer
        </div>
      </SidebarHeader>
      <SidebarContent>
        {Object.entries(categories).map(([category, properties]) => (
          <SidebarGroup key={category}>
            <SidebarGroupLabel className="flex items-center gap-2 text-xs font-bold tracking-widest text-muted-foreground/70 uppercase py-4">
                {getIcon(category)}
                {category}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {properties.map((prop) => (
                  <SidebarMenuItem key={prop.id}>
                    <SidebarMenuButton 
                        isActive={selectedPropertyId === prop.id}
                        onClick={() => onSelectProperty(prop.id)}
                        className="cursor-pointer hover:bg-accent/50 transition-colors py-5"
                    >
                      <span className={selectedPropertyId === prop.id ? "font-bold" : ""}>
                        {prop.name}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  )
}
