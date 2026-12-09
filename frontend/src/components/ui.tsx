import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import React, { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";

export const Button = React.forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }>(
  function Button({ className = "", variant = "secondary", ...props }, ref) {
    return <button ref={ref} className={`ps-button ps-button--${variant} ${className}`} {...props} />;
  },
);

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`ps-input ${className}`} {...props} />;
}

export function Select({ className = "", ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={`ps-input ${className}`} {...props} />;
}

export function Badge({ tone, children }: { tone: "success" | "warning" | "danger" | "neutral"; children: ReactNode }) {
  return <span className={`ps-badge ps-badge--${tone}`}>{children}</span>;
}

export const Dialog = DialogPrimitive.Root;
export const AlertDialog = AlertDialogPrimitive.Root;
export const AlertDialogCancel = AlertDialogPrimitive.Cancel;

export function DialogContent({ title, description, closeLabel, kind = "modal", children }: {
  title: string;
  description: string;
  closeLabel: string;
  kind?: "modal" | "drawer";
  children: ReactNode;
}) {
  return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="ps-overlay" />
    <DialogPrimitive.Content className={kind === "drawer" ? "ps-drawer" : "ps-modal"}>
      <div className="ps-dialog-heading">
        <div>
          <DialogPrimitive.Title>{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description>{description}</DialogPrimitive.Description>
        </div>
        <DialogPrimitive.Close className="ps-icon-button" aria-label={closeLabel}><X aria-hidden="true" size={18} /></DialogPrimitive.Close>
      </div>
      <div className="ps-dialog-body">{children}</div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
}

export function AlertDialogContent({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <AlertDialogPrimitive.Portal>
    <AlertDialogPrimitive.Overlay className="ps-overlay" />
    <AlertDialogPrimitive.Content className="ps-alert">
      <AlertDialogPrimitive.Title>{title}</AlertDialogPrimitive.Title>
      <AlertDialogPrimitive.Description>{description}</AlertDialogPrimitive.Description>
      {children}
    </AlertDialogPrimitive.Content>
  </AlertDialogPrimitive.Portal>;
}
