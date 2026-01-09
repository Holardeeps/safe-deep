import React from 'react'
import InsightCard from './InsightCard'
import { GitCommit } from 'lucide-react'

const InsightsBox = () => {

    type constType = {
        name: string,
        icon: string,
        value: string | number,
    }

    const constants: constType[] = [
        {
            name: "Version",
            icon: "icon",
            value: "123453"
        },
        {
            name: "Vulnerabilities",
            icon: "danger",
            value: "5"
        },
        {
            name: "OpenSSF Scorecard",
            icon: "card",
            value: "9.5/10"
        },
        {
            name: "License",
            icon: "sense",
            value: "APACHE-2.0"
        },
        {
            name: "Ecosystem",
            icon: "eco",
            value: "Go"
        },
    ]

    const details = [
        {
            title: "Analysed at: ",
            result: "24 OCT 2025, 10:08"
        },
        {
            title: "Source: ",
            result: "https://pnpmjwkdj/wd/js/ejnsj/.tgz"
        },
        {
            title: "SHA256: ",
            result: "2332383488279290792jwdjhyy98ye8288209990"
        },
        {
            title: "Confidence: ",
            result: "4983y9898b3e9y38cyo93yt83y4b"
        },
    ]
    
  return (
    <section className='bg-white container mx-auto p-5 rounded-sm'>
        {/* Top insights box */}
        <div className="m-3">
            <div className="inline-flex items-center justify-center text-2xl">
                <GitCommit />
                <h2 className="m-1 font-bold">{"next@15.5.4"}</h2>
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
