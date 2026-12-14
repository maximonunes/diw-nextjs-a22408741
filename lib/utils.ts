import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// junta classes Tailwind e resolve conflitos (padrão do shadcn/ui)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
