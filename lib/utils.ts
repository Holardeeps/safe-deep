import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function TruncateText(text: string, maxLength: number): string {
  if(text.length <= maxLength) return text;

  return text.slice(0, maxLength) + "..."
}

type RiskLevel = "Low" | "High" | "Medium" | "Critical" | "Unspecified"

export function getRiskBadge(risk: RiskLevel) {
  switch (risk) {
    case "Low":
      return "bg-blue-300 text-blue-600"
    case "Medium":
      return "bg-yellow-300 text-yellow-600"
    case "High":
      return "bg-pink-300 text-pink-600"
    case "Critical":
      return "bg-red-300 text-red-600"
    case "Unspecified":
      return "bg-teal-300 text-teal-600"
  }
}