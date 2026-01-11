import React from 'react'
import InsightCard from './InsightCard'
import { GitCommit } from 'lucide-react'
import { Param } from '@/app/p/[ecosystem]/[name]/[version]/page'
import { getPackageInsights } from '@/app/actions/getPackageInsights'
import { getMalwareAnalysis } from '@/app/actions/getMalysis'

type InsightBoxProps = {
    param: Param
}
export type constType = {
    name: string,
    value: string | number,
}

const InsightsBox = async ({ param }: InsightBoxProps) => {

    const { ecosystem, name, version } = await param

    const insights = await getPackageInsights(ecosystem, name, version)
    const malysis = await getMalwareAnalysis(ecosystem, name, version)

    // console.log(ecosystem, name, version)

    

    const constants: constType[] = [
        {
            name: "Version",
            value: insights.packageVersion.version
        },
        {
            name: "Vulnerabilities",
            value: insights.insight.vulnerabilities.length
        },
        {
            name: "OpenSSF Scorecard",
            value: Number(insights.insight.projectInsights[0].scorecard.score.toFixed(1))
        },
        {
            name: "License",
            value: insights.insight.licenses.licenses[0].licenseId
        },
        {
            name: "Ecosystem",
            value: insights.packageVersion.package.name
        },
    ]

    const details = [
        {
            title: "Analysed at: ",
            result: malysis.report.analyzedAt
        },
        {
            title: "Source: ",
            result: malysis.report.target.origin
        },
        {
            title: "SHA256: ",
            result: malysis.report.target.sha256
        },
        {
            title: "Confidence: ",
            result: malysis.report.inference.confidence
        },
    ]
    
  return (
    <section className='bg-white container mx-auto p-5 rounded-sm'>
        {/* Top insights box */}
        <div className="m-3">
            <div className="inline-flex items-center justify-center text-2xl">
                <GitCommit />
                <h2 className="m-1 font-bold">{name} @{version}</h2>
            </div>
            
            {
                details.map(({ result, title}) => (
                    <div key={title} className="flex gap-1">
                        <p className="text-gray-400">{title}</p>
                        {"  "}
                        <p className=""> {result}</p>
                    </div>
                ))
            }
        </div>

            {/*  insights card container */}
        <div className="grid grid-flow-col auto-cols-fr gap-4">
            {/* changed to grid since the number of columns is fixed */}
        {/* <div className="flex gap-4 flex-wrap p-4 w-full"> */}
            {
                constants.map((constant) => (
                    <InsightCard key={constant.name} constant={constant} />
                ))
            }
        </div>
    </section>
  )
}

export default InsightsBox
