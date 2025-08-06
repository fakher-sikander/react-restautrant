import React from 'react'

function Contact() {
  return (
    <>
      <div className='bg-yellow-50 h-screen'>
        <div className='flex flex-row justify-evenly  '>
          <div className="flex flex-col justify-between  items-start ml-12 pl-16">
            <h1 className="text-4xl font-bold italic font-[Pacifico] mb-4 text-black mt-20">
              Contact Us
            </h1>
            <p className="text-lg text-gray-800 leading-relaxed ">
              Serving authentic flavours with high-quality ingredients, crafted for a
            </p>

            <p className="text-lg text-gray-800 leading-relaxed mb-4">
              delightful dinning experience
            </p>

            <h1 className="text-3xl font-bold italic font-[Pacifico] text-black mt-12 mb-8">
              Restaurent
            </h1>

            <h3 className='text-xl font-bold italic text-black mb-2'>
              Address:
            </h3>

            <p className='mb-4'>
              64-Z Block, DHA, Lahore, Pakistan
            </p>

            <h3 className='text-xl font-bold italic text-black mb-2'>
              Phone:
            </h3>

            <p className='mb-4'>
              042 111 444 411
            </p>

            <h3 className='text-xl font-bold italic text-black mb-2'>
              Email:
            </h3>

            <p className='mb-4'>
              info@bundukhan.pk

            </p>

          </div>

          <div className="bg-white h-1/2 w-2/5 mt-32 p-6 mr-20 rounded">
            <h1 className="text-4xl font-bold italic font-[Pacifico] text-black">
              Have any Questions?
            </h1>
            <div className='flex flex-row '>
              <div>
                <h3 className="mt-6 font-semibold">
                  Name
                </h3>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="p-2 border border-gray-300 rounded  w-full"
                />
              </div>
              <div className='ml-8'>
                <h3 className="mt-6 font-semibold">
                  Email
                </h3>
                <input
                  type="text"
                  placeholder="Enter your email"
                  className="p-2 border border-gray-300 rounded  w-full "
                />
              </div>
            </div>

            <div className='mt-6'>
              <h3 className="mt-6 font-semibold">
                  Phone No
                </h3>
            <input
            type='text'
            placeholder='Enter your Conntact number'
            className='p-2 border border-gray-300 rounded w-full'></input>
            </div>

            <div className="mt-6">
              <h3 className="mt-6 font-semibold">
                  Your Message
                </h3>
            <textarea
    rows={5}
    className="p-2 border border-gray-300 rounded w-full resize-none"
            ></textarea>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Contact