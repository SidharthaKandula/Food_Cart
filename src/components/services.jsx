import React from 'react';
import Fdimg1 from "./../assets/biryani2-0YgeW9Uq.png";
import Fdimg2 from "./../assets/biryani3-2P17nmNK.png";
import Fdimg3 from "./../assets/biryani5-Dqmynf2n.png";

const Services = () => {
  const ServicesData = [
    {
      id: 1,
      img: Fdimg1,
      name: 'Biryani',
      description:
        'Aromatic basmati rice cooked with tender meat and spices, garnished with fried onions and fresh herbs.',
    },
    {
      id: 2,
      img: Fdimg2,
      name: 'Chicken Curry',
      description:
        'Succulent chicken pieces simmered in a rich and flavorful curry sauce made with a blend of spices.',
    },
    {
      id: 3,
      img: Fdimg3,
      name: 'Paneer Tikka',
      description:
        'Cubes of paneer marinated in yogurt and spices, grilled to perfection and served with mint chutney.',
    },
  ];

  return (
    <div className="py-10">
      <div className="container mx-auto">
        <div className="text-center mb-20 max-w-[400px] mx-auto">
          <p className="text-sm bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Our Services
          </p>
          <h1 className="text-4xl font-bold">Services</h1>
          <p className="text-us text-gray-400">
            FoodZone offers a complete and convenient food ordering experience with a range
            of high-quality services. Users can easily explore restaurants, browse menus,
            and discover trending dishes through a powerful search system.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-14 md:gap-5 place-items-center">
          {ServicesData.map(({ id, img, name, description }) => (
            <div
              key={id}
              className="max-w-[300px] group rounded-2xl bg-white dark:bg-gray-800 
              hover:bg-primary hover:text-white duration-300 p-4 shadow-xl"
            >
              <div className="h-[100px]">
                <img
                  src={img}
                  alt={name}
                  className="max-w-[200px] mx-auto block transform -translate-y-14 
                  group-hover:scale-105 group-hover:rotate-6 duration-300"
                />
              </div>

              <div>
                <h1 className="text-xl font-bold">{name}</h1>
                <p className="text-gray-500 text-sm line-clamp-2">{description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Services;
