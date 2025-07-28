import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const Banner = () => {
  const slides = [
    {
      id: 1,
      title: "Global Scholarship Fair 2025",
      description: "Discover 500+ scholarships from top universities worldwide. Limited seats available!",
      image: "https://media.istockphoto.com/id/1992053535/photo/latin-american-female-student-showing-thumb-up-with-group-of-caucasian-and-african-american.jpg?s=612x612&w=0&k=20&c=yBaI15n4E1UjwQz7MiMK994gVc9tsQdtcJz3vDQEcyk=",
      cta: "Register Now",
      link: "/scholarships"
    },
    {
      id: 2,
      title: "Fully Funded STEM Scholarships",
      description: "Applications open for engineering and technology programs in the USA and Europe",
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      cta: "View Programs",
      link: "/scholarships?category=STEM"
    },
    {
      id: 3,
      title: "Early Bird Application Discount",
      description: "Get 20% off on application fees for all scholarships applied before December 15",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      cta: "Apply Now",
      link: "/promotions"
    }
  ];

  return (
    <div className="relative w-full h-[400px] md:h-[500px] lg:h-[600px]">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-full"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              {/* Background Image with Overlay */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              >
                <div className="absolute inset-0 bg-black opacity-70"></div>
              </div>
              
              {/* Content */}
              <div className="relative h-full flex flex-col justify-center items-start text-white px-8 md:px-16 lg:px-24 max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-xl mb-8 drop-shadow-md">
                  {slide.description}
                </p>
                <a
                  href={slide.link}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg text-white font-semibold hover:from-blue-700 hover:to-blue-900 transition-all duration-300 shadow-lg"
                >
                  {slide.cta}
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Banner;