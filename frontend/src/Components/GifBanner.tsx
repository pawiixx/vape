import React from 'react'

export default function GifBanner() {
  return (
<div className="pt-20 px-1 pb-10">
    <div className="overflow-hidden rounded-2xl bg-[#141833] shadow-lg">
        <img
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl-req7OpP8oaMumNbHGb4yDEGOY7X_PtZ4g&s'
        alt="Promo gif"
        className="h-72 w-full object-cover"
        />
    </div>
    <div className='pt-5 text-[#6B5BFF]'>
        <h2 className='font-semibold text-3xl text-center pb-4'>Najlepsze jednorazówki</h2>
        <p>Lorem Ipsum is simply dummy 
            text of the printing and 
            typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown 
            printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic
        </p>
    </div>
</div>
  )
}
