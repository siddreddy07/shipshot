import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// joins class names together (used by shadcn components)
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
