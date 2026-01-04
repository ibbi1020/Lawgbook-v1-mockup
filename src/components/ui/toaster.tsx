import * as React from "react"
import { Toast, ToastProvider, ToastViewport } from "@/components/ui/toast"
import { useToast } from "@/hooks/use-toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider>
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="grid gap-1">
              {title && <ToastTitle>{title}</ToastTitle>}
              {description && (
                <ToastDescription>{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}

// Minimal placeholder components to fix imports
const ToastTitle = ({ children }: { children: React.ReactNode }) => <div className="font-semibold">{children}</div>
const ToastDescription = ({ children }: { children: React.ReactNode }) => <div className="text-sm opacity-90">{children}</div>
const ToastClose = () => <button className="absolute right-2 top-2 rounded-md p-1 opacity-50 hover:opacity-100">✕</button>
