"use client"

import { PlusCircle, Search, BarChart3, Camera, MessageSquare, Map } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

const quickActions = [
  {
    title: "Report an Issue",
    description: "File a new report about a local concern",
    icon: PlusCircle,
    href: "/report",
    variant: "civic" as const,
    featured: true,
  },
  {
    title: "Track My Reports",
    description: "Check the status of your submissions",
    icon: Search,
    href: "/track",
    variant: "default" as const,
  },
  {
    title: "Impact Analytics",
    description: "View statistics on reported issues",
    icon: BarChart3,
    href: "/analytics",
    variant: "default" as const,
  },
  {
    title: "Snap & Send",
    description: "Report an issue instantly with a photo",
    icon: Camera,
    href: "/report?mode=camera",
    variant: "default" as const,
  },
  {
    title: "Community Hub",
    description: "Discuss local topics with neighbors",
    icon: MessageSquare,
    href: "/community",
    variant: "default" as const,
  },
  {
    title: "Nearby Issues Map",
    description: "Explore a map of reported concerns",
    icon: Map,
    href: "/map",
    variant: "default" as const,
  },
]

export function QuickActions() {
  const navigate = useNavigate()

  return (
    <Card className="animate-slide-in-right">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon

            return (
              <Button
                key={action.title}
                variant={action.variant}
                className={`h-auto p-4 justify-start text-left relative transition-all duration-200 hover:scale-[1.02] ${
                  action.featured ? "col-span-full sm:col-span-2" : ""
                }`}
                onClick={() => navigate(action.href)}
              >
                {action.featured && (
                  <div className="absolute top-3 right-3">
                    <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                )}

                <div className="flex items-center gap-3 w-full">
                  <div
                    className={`p-2.5 rounded-lg shrink-0 ${
                      action.variant === "civic" ? "bg-white/20" : "bg-primary/10"
                    }`}
                  >
                    <Icon className={`h-2 w-10 ${action.variant === "civic" ? "text-white" : "text-primary"}`} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4
                      className={`font-semibold text-sm leading-tight mb-1 ${
                        action.variant === "civic" ? "text-white" : "text-foreground"
                      }`}
                    >
                      {action.title}
                    </h4>
                    <p
                      className={`text-xs leading-relaxed ${
                        action.variant === "civic" ? "text-white/80" : "text-muted-foreground"
                      }`}
                    >
                      {action.description}
                    </p>
                  </div>
                </div>
              </Button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}