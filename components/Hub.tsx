"use client"

import { useState } from 'react';
import Overview from './Overview';
import Vulnerabilities from './Vulnerabilities';
import Version from './Version';
import License from './License';
import { Param } from '@/app/p/[ecosystem]/[name]/[version]/page';

type HubProps = {
    param: Param
}

type ActiveTab = "overview" | "vulnerability" | "license" | "version" 
// const ITEMS = ["overview", "vulnerability", "license", "version"] as const;
// type ItemType = (typeof ITEMS)[number]

const Hub = ({ param }: HubProps) => {

    const [activeTab, setActiveTab] = useState<ActiveTab>('overview')
    
  return (
    <section className="container mx-auto space-y-4">
        <div className="space-x-3">
            <button
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-md cursor-pointer text-md transition-all ${
                    activeTab === "overview"
                    ? "bg-white text-black"
                    : "text-gray-500"
                }`}
            >
                Overview
            </button>
            <button
                onClick={() => setActiveTab("vulnerability")}
                className={`px-4 py-2 rounded-md cursor-pointer text-md transition-all ${
                    activeTab === "vulnerability"
                    ? "bg-white text-black"
                    : "text-gray-500"
                }`}
            >
                Vulnerabilities
            </button>
            <button
                onClick={() => setActiveTab("version")}
                className={`px-4 py-2 rounded-md cursor-pointer text-md transition-all ${
                    activeTab === "version"
                    ? "bg-white text-black"
                    : "text-gray-500"
                }`}
            >
                Versions
            </button>
            <button
                onClick={() => setActiveTab("license")}
                className={`px-4 py-2 rounded-md cursor-pointer text-md transition-all ${
                    activeTab === "license"
                    ? "bg-white text-black"
                    : "text-gray-500"
                }`}
            >
                License
            </button>
        </div>
        <div className="">
            {
                activeTab === 'overview' && <Overview />
            }
            {
                activeTab === 'vulnerability' && <Vulnerabilities />
            }
            {
                activeTab === 'version' && <Version />
            }
            {
                activeTab === 'license' && <License />
            }
        </div>
    </section>
  )
}

export default Hub
