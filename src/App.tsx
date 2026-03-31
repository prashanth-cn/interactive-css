import { useState } from "react"
import { AppSidebar } from "@/components/app-sidebar"
import { PropertyDemo } from "@/components/property-demo"
import { CSS_PROPERTIES } from "@/lib/css-data"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"

export default function App() {
  const [selectedId, setSelectedId] = useState(CSS_PROPERTIES[0].id)
  const selectedProperty = CSS_PROPERTIES.find(p => p.id === selectedId)!

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar 
            selectedPropertyId={selectedId} 
            onSelectProperty={setSelectedId} 
        />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden md:block">
                  <BreadcrumbLink href="#">
                    CSS Properties
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden md:block" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="capitalize">{selectedProperty.category}</BreadcrumbPage>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="font-bold">{selectedProperty.name}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </header>
          <main className="flex flex-1 flex-col gap-4 p-8 max-w-5xl mx-auto w-full">
            <PropertyDemo property={selectedProperty} />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
