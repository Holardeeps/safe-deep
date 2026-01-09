import React from 'react'

const Overview = () => {
  return (
    <section className='container mx-auto bg-white flex pt-8 mb-8'>
      <aside className='w-1/6' />
      <div className="flex-1 pl-4 max-w-4xl mb-8">

          {/* Summary container div */}
        <div className="border-l-4 border-[#148677c7] mb-4 p-6">
          <h2 className="font-semibold text-2xl">Summary</h2>
          <p className="text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos nesciunt molestiae totam atque reiciendis facere eaque ad necessitatibus ducimus ratione, molestias dolorem unde! Ipsum repellendus rerum quasi recusandae, libero nam expedita velit. Repellat impedit autem beatae esse harum cumque culpa voluptatibus reiciendis tenetur amet labore maxime voluptates consectetur aspernatur, nisi perspiciatis commodi, doloremque dicta. Earum tempore magnam eum libero repellendus!</p>
        </div>

        {/* Verification container div */}
        <div className="border-l-4 border-gray-300 mb-4 p-6">
          <h2 className="font-semibold text-2xl">Verification Record</h2>
          <p className="text-gray-400">. Repellat impedit autem beatae esse harum cumque culpa voluptatibus reiciendis tenetur amet labore maxime voluptates consectetur aspernatur, nisi perspiciatis commodi, doloremque dicta. Earum tempore magnam eum libero repellendus!</p>
        </div>

        {/* Details container div */}
        <div className="border-l-4 border-gray-300 mb-4 p-6">
          <h2 className="font-semibold text-2xl">Details</h2>
          <p className="text-gray-400">. Repellat impedit autem beatae esse harum cumque culpa voluptatibus lorem50 </p>
        </div>
      </div>
    </section>
  )
}

export default Overview
