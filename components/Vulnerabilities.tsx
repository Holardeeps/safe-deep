import { getRiskBadge, TruncateText } from '@/lib/utils'
import { Badge } from './ui/badge'
import { ArrowUpCircleIcon, CircleArrowDown, CircleDashed, CircleSlash, TrafficCone } from 'lucide-react'

const Vulnerabilities = () => {

  type RiskLevel = "Low" | "High" | "Medium" | "Critical" | "Unspecified"

  interface Vulnerability {
    id: string
    summary: string
    risk: RiskLevel
    published: string
    modified: string
  }

  const vulnerables: Vulnerability[] = [
    {
      id: "235rt-5n4j4-i3o-3235r",
      summary: "The vulnerability request from the insights by the check done by the safedep safe check",
      risk: "Low",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
    {
      id: "235rt-5n4j4-3545-3235r",
      summary: "Vulnerability request done by the safedep safe check",
      risk: "High",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
    {
      id: "235rt-5n4j4-63739-rn4u",
      summary: "The vulnerability insights by  safedep safe check",
      risk: "Critical",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
    {
      id: "235rt-2363h-beye6-u9nw",
      summary: "The safedep safe check",
      risk: "Unspecified",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
    {
      id: "swh4-n47298-3b732-j2ih2u",
      summary: "The vulnerability request from the insights by the check done by the safedep safe check",
      risk: "Medium",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
    {
      id: "swh4-n47298-3b732-j2ih2u",
      summary: "The vulnerability request from the insights by the check done by the safedep safe check",
      risk: "Medium",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
    {
      id: "swh4-n47298-3b732-j2ih2u",
      summary: "The vulnerability request from the insights by the check done by the safedep safe check",
      risk: "Medium",
      published: "08/14/2025",
      modified: "12/08/2025",
    },
  ]
  
  return (
    <section className="container mx-auto bg-white mb-8">

      {/* Table header */}
      <div className="w-full grid grid-cols-16 border-b border-border text-lg text-gray-400">
        <div className="col-span-4 p-4">Vulnerabilty ID </div>
        <div className="col-span-6 p-4">Summary</div>
        <div className="col-span-2 p-4">Risk</div>
        <div className="col-span-2 p-4">Published</div>
        <div className="col-span-2 p-4">Modified</div>
      </div>

      {/* Table Body */}
      <div className="divide-y divide-border">
          {
            vulnerables.map(({ id, summary, risk, published, modified }, ind) => (
              <div key={ind} className="w-full grid grid-cols-16 border-b border-border transition-colors">
                <div className="col-span-4 p-4">{id}</div>
                <div className="col-span-6 p-4">{TruncateText(summary, 45)}</div>
                <div className="col-span-2 p-2">
                  <Badge className={`${getRiskBadge(risk)} font-medium py-2 px-4 text-sm rounded-lg`}>
                    {risk === 'High' ? <ArrowUpCircleIcon /> : risk === "Medium" ? <CircleSlash /> : risk === "Critical" ? <TrafficCone /> : risk === "Low" ? <CircleArrowDown /> : <CircleDashed /> }
                    {risk}
                  </Badge>
                </div>
                <div className="col-span-2 p-4">{published}</div>
                <div className="col-span-2 p-4">{modified}</div>
              </div>
            ))
          }
      </div>
    </section>
  )
}

export default Vulnerabilities
