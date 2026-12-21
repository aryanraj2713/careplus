"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Radio from "@radix-ui/react-radio-group";
import { X, type LucideIcon } from "lucide-react";
import { choices, type Answer } from "../lib/check";

export function Modal({
  trigger,
  title,
  description,
  children,
}: {
  trigger: React.ReactElement;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-10 bg-ink/40 backdrop-blur-xs" />
        <Dialog.Content className="card fixed top-1/2 left-1/2 z-20 max-h-[90dvh] w-[min(92%,460px)] -translate-1/2 overflow-auto p-6 sm:p-8">
          <Dialog.Title className="pr-9 text-2xl">{title}</Dialog.Title>
          <Dialog.Description className="mt-2 mb-5 text-sm text-muted">
            {description}
          </Dialog.Description>
          {children}
          <Dialog.Close
            aria-label="Close"
            className="absolute top-4 right-4 rounded-full p-2 hover:bg-gray-100"
          >
            <X size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Detail({
  icon: Icon,
  label,
  hint,
  evidence,
  value,
  onChange,
}: {
  icon: LucideIcon;
  label: string;
  hint: string;
  evidence?: string;
  value?: Answer;
  onChange: (value: Answer) => void;
}) {
  return (
    <div className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3.5">
        <div className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-[#e9f5ee] text-brand">
          <Icon size={22} strokeWidth={1.8} />
        </div>
        <div>
          <h3 className="text-[16px] font-bold tracking-tight">{label}</h3>
          <p className="mt-0.5 text-[13.5px] leading-5 text-muted">{hint}</p>
          {evidence && (
            <p
              data-evidence
              className="mt-1 break-all text-sm font-semibold text-brand"
            >
              {evidence}
            </p>
          )}
        </div>
      </div>
      <Radio.Root
        aria-label={label}
        value={value ?? ""}
        onValueChange={onChange}
        className="flex shrink-0 gap-1 rounded-xl border border-line bg-[#f7f8f6] p-1 sm:w-[208px]"
      >
        {choices.map((option) => (
          <Radio.Item
            key={option}
            value={option}
            className="min-h-9 flex-1 rounded-lg px-2 text-sm font-semibold text-[#465851] hover:bg-white data-[state=checked]:bg-brand data-[state=checked]:text-white data-[state=checked]:shadow-sm"
          >
            {option}
          </Radio.Item>
        ))}
      </Radio.Root>
    </div>
  );
}
