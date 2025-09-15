import React from 'react';
import BannerCard from '../home/BannerCard';

const Banner = () => {
  return (
    <div className="px-4 lg:px-24 bg-teal-100 flex items-center">
      <div className="flex w-full flex-col md:flex-row justify-between items-center gap-12 py-40">
        {/* Left Side */}
        <div className='md:w-1/2 space-y-8 h-full'>
          <h2 className='text-5xl font-bold leading-snug text-black'>Buy and Sell your Book  <span className='text-blue-700'> for 
            the Best prices</span></h2>
          <p className='md:4/5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam sunt reiciendis explicabo quaerat cupiditate, qui ducimus rem, earum, ratione impedit laudantium. Iusto, obcaecati. Illo ab quod mollitia, corporis natus odit?</p>
             <div>
              <input type='search' none='search' id='search' placeholder='search a book' className='py-2 
              px-2 rounded-sm outline-none'/>
              <button className='bg-blue-700 px-6 py-2 text-white font-medium hover:bg-black
              transition-all ease-in duration-200'>search</button>
              </div>   
        </div>
        
       
        {/* Right Side */}
        <div><BannerCard/></div>
      </div>
    </div>
  );
};

export default Banner;