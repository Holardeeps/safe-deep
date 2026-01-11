import Link from "next/link"

type VersionProps = {
  insights: any
}

type Version = {
  version: string
  publishedAt: string
  defaultVersion?: boolean
}

const Version = ({ insights}: VersionProps) => {

  const versions: Version[] = insights.insight.availableVersions

  // interface Version {
  //   version: string
  //   publishedAt: string
  //   latest?: boolean
  //   doc: string
  // }

  // const versions: Version[] = [
  //   {
  //     version: '0.2.34',
  //     publishedAt: '08/12/2023',
  //     doc: "https://github.com",
  //     latest: true
  //   },
  //   {
  //     version: '1.2.34',
  //     publishedAt: '08/06/2023',
  //     doc: "https://safedep.io",
  //   },
  //   {
  //     version: '2.5.34',
  //     publishedAt: '23/02/2013',
  //     doc: "https://git.com",
  //   },
  //   {
  //     version: '0.5.67',
  //     publishedAt: '17/09/2020',
  //     doc: "https://notion.com",
  //   },
  //   {
  //     version: '0.2.54',
  //     publishedAt: '08/12/2023',
  //     doc: "https://discord.com",
  //   },
  // ]
  
  return (
    <section className="container mx-auto bg-white mb-8">
      <div className="w-full grid grid-cols-10 border-b border-border text-gray-400">
        <div className="col-span-7 p-4">Vulnerabilty ID </div>
        <div className="col-span-3 p-4">Summary</div>
      </div>
      {/* {
        versions.map(({version, latest, publishedAt, doc}) => (
          <div key={version} className="w-full grid grid-cols-10 border-b border-border transition-colors">
            <div className="col-span-7 p-4">
              <p className="bg-gray-100 inline p-1 rounded-lg mr-2">{version}</p>
              {
              latest && <p className="bg-teal-100 inline p-1 rounded-lg">latest</p>
              }
            </div>
            <div className="col-span-3 p-4 flex gap-8">
              <p className="pr-6 mr-4 text-lg">{publishedAt}</p>
              <Link 
                className="ml-4 pl-6 border-l-2 border-border text-[#0d7063c7]"
                href={doc}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Version
                </Link>
            </div>
          </div>
        ))
      } */}
      {
        [...versions].reverse().map(({version, publishedAt, defaultVersion}, i) => (
          <div key={version} className="w-full grid grid-cols-10 border-b border-border transition-colors">
            <div className="col-span-7 p-4">
              <p className="bg-gray-100 inline p-1 rounded-lg mr-2">{version}</p>
              {
              // i === versionss.length -1 && <p className="bg-teal-100 inline p-1 rounded-lg">latest</p>
              i === 0 && <p className="bg-teal-100 inline p-1 rounded-lg">latest</p>
              }
              { defaultVersion && <p className="bg-blue-100 inline p-1 rounded-lg">default version</p>}
            </div>
            <div className="col-span-3 p-4 flex gap-8">
              <p className="pr-6 mr-4 text-lg">{publishedAt.slice(0, publishedAt.indexOf("T"))}</p>
              <Link 
                className="ml-4 pl-6 border-l-2 border-border text-[#0d7063c7]"
                href={"/"}
                // target="_blank"
                // rel="noopener noreferrer"
              >
                View Version
                </Link>
            </div>
          </div>
        ))
      }
    </section>
  )
}

export default Version
