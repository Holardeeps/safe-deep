import React from 'react'

const License = () => {

  interface LicenseData {
    id: string
    name: string
    url: string
  }

  const licenses: LicenseData[] = [
    { id: 'Apache 2.0', name: 'Apache 2.0 "New" or "Released"', url: "https://apache/2%0" },
    { id: 'BSD 33C', name: 'BSD 33 Clause config"', url: "https://bsd33c/2%0" },
    { id: 'Nixer', name: 'Nixer dddnf "Released"', url: "https://nixerdd/mpnr/itse34" },
  ]
  
  return (
    <section className="container mx-auto bg-white mb-8">
      <div className="w-full grid grid-cols-10 border-b border-border text-gray-400">
        <div className="col-span-4 p-4">License ID </div>
        <div className="col-span-3 p-4">License Name</div>
        <div className="col-span-3 p-4">Reference URL</div>
      </div>
      {
        licenses.map(({ id, name, url}) => (
          <div key={id} className="w-full grid grid-cols-10 border-b border-border">
            <div className="col-span-4 p-4">{id} </div>
            <div className="col-span-3 p-4">{name}</div>
            <div className="col-span-3 p-4">{url}</div>
          </div>
        ))
      }
    </section>
  )
}

export default License
