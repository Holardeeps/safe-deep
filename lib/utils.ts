import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function TruncateText(text: string, maxLength: number): string {
  if(text.length <= maxLength) return text;

  return text.slice(0, maxLength) + "..."
}

type RiskLevel = "RISK_LOW" | "RISK_HIGH" | "RISK_MEDIUM" | "RISK_CRITICAL" | "RISK_UNSPECIFIED"
export function getRiskBadge(risk: RiskLevel) {
  switch (risk) {
    case "RISK_LOW":
      return "bg-blue-300 text-blue-600"
    case "RISK_HIGH":
      return "bg-yellow-300 text-yellow-600"
    case "RISK_MEDIUM":
      return "bg-pink-300 text-pink-600"
    case "RISK_CRITICAL":
      return "bg-red-300 text-red-600"
    case "RISK_UNSPECIFIED":
      return "bg-teal-300 text-teal-600"
  }
}