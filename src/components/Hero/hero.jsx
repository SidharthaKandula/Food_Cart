import React from 'react'
import Fdimg1 from "../..//assets/biryani2-0YgeW9Uq.png";
import Fdimg2 from "../../assets/biryani3-2P17nmNK.png";
import Fdimg3 from "../../assets/biryani5-Dqmynf2n.png";
import Bgimg from "../../assets/pexels-myfoodie-2638028.jpg";

const Hero = () => {

  const bgStyle = {
    backgroundImage: `url(${Bgimg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    width: "100%",
    height: "100%"
  };

  const [imageid, setImageid] = React.useState(Fdimg1);

  const ImageList = [
    { id: 1, imgsrc: Fdimg1 },
    { id: 2, imgsrc: Fdimg2 },
    { id: 3, imgsrc: Fdimg3 }
  ];

  return (
    <>
      <div 
        style={bgStyle} 
        className="min-h-[550px] sm:min-h-[600px] bg-gray-100 dark:bg-gray-950
                   dark:text-white duration-200 flex justify-center items-center"
      >
        <div className="container pb-8 sm:pb-0">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 
                            text-center sm:text-left order-2 sm:order-1">
              <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold'>Welcome to the Foodie Zone</h1>
              <p className='text-sm'>FoodZone is an online food ordering platform where users can explore delicious dishes,
                 browse restaurants, and place orders quickly and easily. It offers a clean design, fast delivery options, 
                and a smooth user experience, making it convenient for people to enjoy their favorite meals anytime.</p>
                <div>
                  <button className='bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full hover:scale-105 duration-200'>
                    Order Now
                  </button>
                </div>
            </div>
          </div>
          
        </div>
      </div>
    </>
  );
};

export default Hero;
