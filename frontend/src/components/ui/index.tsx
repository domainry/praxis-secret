import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, MoreHorizontal, PanelRightClose, X } from "lucide-react";
import React, { isValidElement, useEffect, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";

const EMPTY_SELECT_VALUE = "__praxis_empty__";
const encodeSelectValue = (value: string) => (value === "" ? EMPTY_SELECT_VALUE : value);
const decodeSelectValue = (value: string) => (value === EMPTY_SELECT_VALUE ? "" : value);

interface ParsedSelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface SelectOptionProps {
  value: string | number;
  disabled?: boolean;
  children?: ReactNode;
}

export function SelectOption(_props: SelectOptionProps): React.ReactElement | null {
  return null;
}

function extractSelectOptions(children: ReactNode): ParsedSelectOption[] {
  const options: ParsedSelectOption[] = [];
  React.Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    if (child.type === React.Fragment) {
      options.push(...extractSelectOptions((child.props as { children?: ReactNode }).children));
      return;
    }
    if (child.type === SelectOption || child.type === "option") {
      const props = child.props as SelectOptionProps;
      const rawValue = props.value === undefined ? "" : String(props.value);
      options.push({ value: rawValue, label: props.children ?? rawValue, disabled: props.disabled });
    }
  });
  return options;
}

export interface SelectProps {
  id?: string;
  name?: string;
  value?: string | number;
  defaultValue?: string | number;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "true" | "false";
  onValueChange?: (value: string) => void;
  onChange?: (event: { target: { value: string }; currentTarget: { value: string } }) => void;
  children?: ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" }>(
  function Button({ className = "", variant = "secondary", ...props }, ref) {
    return <button ref={ref} className={`ps-button ps-button--${variant} ${className}`} {...props} />;
  },
);

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`ps-input ${className}`} {...props} />;
}

export function Select({
  id, name, value, defaultValue, placeholder, disabled, required, className = "",
  "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy, "aria-invalid": ariaInvalid,
  onValueChange, onChange, children,
}: SelectProps) {
  const options = extractSelectOptions(children);
  const encodedValue = value === undefined ? undefined : encodeSelectValue(String(value));
  const encodedDefaultValue = defaultValue === undefined ? undefined : encodeSelectValue(String(defaultValue));
  function handleValueChange(next: string) {
    const decoded = decodeSelectValue(next);
    onValueChange?.(decoded);
    onChange?.({ target: { value: decoded }, currentTarget: { value: decoded } });
  }
  return <SelectPrimitive.Root name={name} value={encodedValue} defaultValue={encodedDefaultValue} disabled={disabled} required={required} onValueChange={handleValueChange}>
    <SelectPrimitive.Trigger
      id={id}
      className={`ps-input ps-select-trigger ${className}`.trim()}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      aria-invalid={ariaInvalid}
    >
      <SelectPrimitive.Value placeholder={placeholder} />
      <SelectPrimitive.Icon className="ps-select-icon"><ChevronDown aria-hidden="true" size={15} /></SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content className="ps-select-content" position="popper" sideOffset={4}>
        <SelectPrimitive.Viewport className="ps-select-viewport">
          {options.map((option) => {
            const encoded = encodeSelectValue(option.value);
            return <SelectPrimitive.Item key={encoded} value={encoded} disabled={option.disabled} className="ps-select-item">
              <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
              <SelectPrimitive.ItemIndicator className="ps-select-item-indicator"><Check aria-hidden="true" size={14} /></SelectPrimitive.ItemIndicator>
            </SelectPrimitive.Item>;
          })}
        </SelectPrimitive.Viewport>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  </SelectPrimitive.Root>;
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

let activeInspectors = 0;

export function InspectorPane({ open, title, description, collapseLabel, onClose, children }: {
  open: boolean;
  title: string;
  description?: string;
  collapseLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const paneRef = useRef<HTMLElement>(null);
  const [resizing, setResizing] = useState(false);

  useEffect(() => {
    if (!open) return;
    activeInspectors += 1;
    document.documentElement.dataset.praxisInspectorOpen = "true";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
      onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      activeInspectors = Math.max(0, activeInspectors - 1);
      if (activeInspectors === 0) delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [open, onClose]);

  function startResize(event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = paneRef.current?.getBoundingClientRect().width || 460;
    setResizing(true);
    function onMouseMove(moveEvent: MouseEvent) {
      const next = Math.min(720, Math.max(340, Math.round(startWidth + (startX - moveEvent.clientX))));
      document.documentElement.style.setProperty("--praxis-inspector-width", `${next}px`);
    }
    function onMouseUp() {
      setResizing(false);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  function resetWidth() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px");
  }

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <aside ref={paneRef} className="praxis-inspector-pane ps-inspector" role="complementary" aria-label={title}>
      <div
        className="praxis-inspector-resizer"
        role="separator"
        aria-orientation="vertical"
        data-resizing={resizing ? "true" : undefined}
        onMouseDown={startResize}
        onDoubleClick={resetWidth}
      />
      <div className="ps-dialog-heading">
        <div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        <button type="button" className="ps-collapse-btn" onClick={onClose} aria-label={collapseLabel}>
          <PanelRightClose aria-hidden="true" size={16} />
          <span>{collapseLabel}</span>
        </button>
      </div>
      <div className="ps-dialog-body">{children}</div>
    </aside>,
    document.body,
  );
}

export interface RowActionItem {
  key: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
}

export function RowActions({ actions, moreLabel, maxInline = 3 }: { actions: RowActionItem[]; moreLabel: string; maxInline?: number }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inline = actions.slice(0, maxInline);
  const overflow = actions.slice(maxInline);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onScroll() { setOpen(false); }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  function toggleMenu(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (open) { setOpen(false); return; }
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect && (rect.width > 0 || rect.height > 0)) {
      setMenuStyle({ position: "fixed", top: rect.bottom + 4, right: Math.max(8, window.innerWidth - rect.right) });
    } else {
      setMenuStyle(undefined);
    }
    setOpen(true);
  }

  return <div
    ref={rootRef}
    className="ps-row-actions"
    onClick={(event) => event.stopPropagation()}
    onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") event.stopPropagation(); }}
  >
    {inline.map((action) => (
      <button
        key={action.key}
        type="button"
        disabled={action.disabled}
        className={`ps-row-action-btn${action.variant && action.variant !== "default" ? ` ps-row-action-btn--${action.variant}` : ""}`}
        onClick={(event) => { event.stopPropagation(); action.onClick(); }}
      >
        {action.label}
      </button>
    ))}
    {overflow.length > 0 && (
      <div className="ps-row-actions-more">
        <button
          ref={triggerRef}
          type="button"
          className="ps-row-action-btn ps-row-action-btn--icon"
          aria-label={moreLabel}
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={toggleMenu}
        >
          <MoreHorizontal aria-hidden="true" size={15} />
        </button>
        {open && (
          <div className="ps-row-actions-menu" role="menu" style={menuStyle}>
            {overflow.map((action) => (
              <button
                key={action.key}
                type="button"
                role="menuitem"
                disabled={action.disabled}
                className={`ps-row-actions-item${action.variant === "danger" ? " ps-row-actions-item--danger" : ""}`}
                onClick={(event) => { event.stopPropagation(); setOpen(false); action.onClick(); }}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>
    )}
  </div>;
}
