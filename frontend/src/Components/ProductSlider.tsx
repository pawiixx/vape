import React, { useState } from 'react'
import { productsF } from '../types/productList';
import { Carousel, Pagination } from 'flowbite-react';
import ProductCard from './ProductCard';

const PAGE_SIZE = 1;

export default function ProductSlider() {
    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(productsF.length / PAGE_SIZE);
    const visibleProducts = productsF.slice(
        (page-1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    console.log(productsF)

  return (
    <section className='mt-6 px-4 flex flex-col gap-5 justify-center items-center'>
        <div>
            {visibleProducts.map((product) => (
                <div
                    key={product.id}
                    className='flex h-full items-center justify-center'
                >
                    <ProductCard product={product} />
                </div>
            ))}
        </div>
        

        <div className='mt-4 flex justify-center'>
            <Pagination 
                layout='navigation'
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                showIcons
            />
        </div>
    </section>
  )
}
