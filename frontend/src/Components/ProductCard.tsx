import React from 'react'

const modules = import.meta.glob('../assets/ProductImages/*.png', {
  eager: true,
  import: 'default'
}) as Record<string, string>

// tworzymy mapę: primeStrawberry -> url
const images: Record<string, string> = {}

Object.entries(modules).forEach(([path, value]) => {
  const fileName = path.split('/').pop()!.replace('.png', '')
  images[fileName] = value
})

type Product = {
  id: number;
  name: string;
  price: string;
  image: string;
  description: string;
}
const ProductCard: React.FC<{product: Product}> = ({ product }) => {
  return (
<div
      className="
        w-[280px] 
        sm:w-[320px] 
        h-[520px] 
        sm:h-[560px]
        rounded-2xl 
        border border-white/10 
        bg-[#141833] 
        shadow-md shadow-[#00AEEF]/40 
        flex flex-col 
        overflow-hidden
      "
    >
      {/* IMAGE – stała wysokość */}
      <div
        className="
          w-full 
          h-[160px] 
          sm:h-[190px]
          flex 
          items-center 
          justify-center 
          bg-[#1c2147]
          shadow-lg
          shadow-[#00AEEF]
          rounded-lg
        "
      >
        <img
          src={images[product.image]}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
        />
      </div>

      <div className='mx-2 mt-6 border border-[#00AEEF]'></div>

      {/* CONTENT */}
      <div className="p-4 flex flex-col flex-grow">

        <h5 className="mb-2 text-base sm:text-lg font-semibold text-white break-words">
          {product.name}
        </h5>

        {/* Opis z limitem linii */}
        <p className="mb-3 text-sm text-gray-300 break-words line-clamp-3">
          {product.description}
        </p>

        <ul className="text-gray-300 text-sm space-y-1 mb-4">
          <li className='flex justify-between'>
            <span>Buchy:</span><span>30000</span>
          </li>
          <li className='flex justify-between'>
            <span>Moc:</span><span>5%</span>
          </li>
          <li className='flex justify-between'>
            <span>Ilość płynu:</span><span>26ml</span>
          </li>
          <li className='flex justify-between'>
            <span>Pojemność baterii:</span><span>920 mAh</span>
          </li>
        </ul>

        {/* Cena zawsze na dole */}
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-lg sm:text-xl font-bold text-[#00AEEF]">
            {product.price}
          </span>

          <button className="
            rounded-lg 
            bg-[#6B5BFF] 
            px-4 
            py-2 
            text-sm 
            font-medium 
            text-white 
            hover:bg-[#5a4cff] 
            transition
          ">
            Kup teraz
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductCard