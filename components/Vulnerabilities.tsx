import { getRiskBadge, TruncateText } from '@/lib/utils'
import { Badge } from './ui/badge'
import { ArrowUpCircleIcon, CircleArrowDown, CircleDashed, CircleSlash, TrafficCone } from 'lucide-react'

type VulnerabilityProps = {
  insights: any
}


  type RiskLevel = "RISK_LOW" | "RISK_HIGH" | "RISK_MEDIUM" | "RISK_CRITICAL" | "RISK_UNSPECIFIED"


  type severity = {
    type: string
    score: string
    risk: RiskLevel
  }
  
  interface Vulnerability {
    id: {
      value: string
    }
    summary: string
    severities: severity[],
    publishedAt: string
    modifiedAt: string
  }

  // const data = {
  //   id: id.value,
  //   summary: summary,
  //   risk: severities.risk,
  //   publishedAt: publishedAt,
  //   modifiedAt: modifiedAt,
  // }
const Vulnerabilities = ({ insights }: VulnerabilityProps) => {

  const pack: Vulnerability[] = insights.insight.vulnerabilities

  // const vulnerables: Vulnerability[] = [
  //   {
  //     id: insights.insight.vulnerabilities[0].id.value,
  //     summary: "The vulnerability request from the insights by the check done by the safedep safe check",
  //     risk: "Low",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  //   {
  //     id: "235rt-5n4j4-3545-3235r",
  //     summary: "Vulnerability request done by the safedep safe check",
  //     risk: "High",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  //   {
  //     id: "235rt-5n4j4-63739-rn4u",
  //     summary: "The vulnerability insights by  safedep safe check",
  //     risk: "Critical",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  //   {
  //     id: "235rt-2363h-beye6-u9nw",
  //     summary: "The safedep safe check",
  //     risk: "Unspecified",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  //   {
  //     id: "swh4-n47298-3b732-j2ih2u",
  //     summary: "The vulnerability request from the insights by the check done by the safedep safe check",
  //     risk: "Medium",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  //   {
  //     id: "swh4-n47298-3b732-j2ih2u",
  //     summary: "The vulnerability request from the insights by the check done by the safedep safe check",
  //     risk: "Medium",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  //   {
  //     id: "swh4-n47298-3b732-j2ih2u",
  //     summary: "The vulnerability request from the insights by the check done by the safedep safe check",
  //     risk: "Medium",
  //     published: "08/14/2025",
  //     modified: "12/08/2025",
  //   },
  // ]
  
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
          {/* {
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
          } */}
          {
            pack.map(({ id, summary, severities, publishedAt, modifiedAt}) => (
              <div key={id.value} className="w-full grid grid-cols-16 border-b border-border transition-colors">
                <div className="col-span-4 p-4">{id.value}</div>
                <div className="col-span-6 p-4">{TruncateText(summary, 45)}</div>
                <div className="col-span-2 p-2">
                  <Badge className={`${getRiskBadge(severities[0].risk)} font-medium py-2 px-4 text-sm rounded-lg`}>
                    {severities[0].risk === 'RISK_HIGH' ? <ArrowUpCircleIcon /> : severities[0].risk === "RISK_MEDIUM" ? <CircleSlash /> : severities[0].risk === "RISK_CRITICAL" ? <TrafficCone /> : severities[0].risk === "RISK_LOW" ? <CircleArrowDown /> : <CircleDashed /> }
                    {severities[0].risk === 'RISK_HIGH' ? 'High' : severities[0].risk === "RISK_MEDIUM" ? 'Medium' : severities[0].risk === "RISK_CRITICAL" ? 'Critical' : severities[0].risk === "RISK_LOW" ? 'Low' : 'Unspecified' }
                    {/* {severities[0].risk} */}
                  </Badge>
                </div>
                <div className="col-span-2 p-4">{publishedAt.slice(0, publishedAt.indexOf("T"))}</div>
                <div className="col-span-2 p-4">{modifiedAt.slice(0, modifiedAt.indexOf("T"))}</div>
              </div>
            ))
          }
      </div>
    </section>
  )
}

export default Vulnerabilities
