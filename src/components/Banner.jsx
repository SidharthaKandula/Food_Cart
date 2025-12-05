import React from 'react'
import { GrSecure } from 'react-icons/gr';
import { IoFastFood } from 'react-icons/io5';
import { GiFoodTruck } from 'react-icons/gi';
import Fdimg1 from "./../assets/biryani2-0YgeW9Uq.png";

const Banner = () => {
  return (
    <div className='min-h-[550px] py-10'>
      <div className='container mx-auto'>
        <div className='grid grid-cols-1 sm:grid-cols-12 gap-10'>
          <div className='sm:col-span-6'>
            <img
              src={Fdimg1}
              alt='biryani'
              className='max-w-[450px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,0.1)]'
            />
          </div>
          <div className='sm:col-span-6 flex flex-col justify-center items-center sm:items-start gap-6'>
            <h1 className='text-3xl sm:text-4xl font-bold text-center sm:text-left'>
              Yummy Biryani
            </h1>
            <p className='text-sm text-gray-600 dark:text-gray-300 tracking-wide leading-6 text-center sm:text-left'>
              Our biryani is crafted with handpicked spices, slow-cooked basmati rice,
              and succulent meat to give you an unforgettable dining experience.
              Whether you love rich flavors or spicy blends, we bring authentic Indian
              taste right to your plate.
            </p>
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 mt-4 place-items-center w-full'>

              <div className='flex flex-col items-center gap-3'>
                <GrSecure className='text-4xl h-20 w-20 shadow-md p-5 rounded-full bg-violet-100 dark:bg-violet-400 hover:scale-110 duration-300' />
                <p className='text-gray-600 text-sm dark:text-gray-300'>Secure & Trusted</p>
              </div>

              <div className='flex flex-col items-center gap-3'>
                <IoFastFood className='text-4xl h-20 w-20 shadow-md p-5 rounded-full bg-violet-100 dark:bg-violet-400 hover:scale-110 duration-300' />
                <p className='text-gray-600 text-sm dark:text-gray-300'>Freshly Cooked</p>
              </div>

              <div className='flex flex-col items-center gap-3'>
                <GiFoodTruck className='text-4xl h-20 w-20 shadow-md p-5 rounded-full bg-violet-100 dark:bg-violet-400 hover:scale-110 duration-300' />
                <p className='text-gray-600 text-sm dark:text-gray-300'>Fast Delivery</p>
              </div>

            </div>
            <div className='mt-8 w-full text-center sm:text-left'>
              <button className='bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full hover:scale-105 duration-200'>
                Order Now
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Banner;
