import { useEffect, useState } from 'react'
import axios from 'axios'
import { Swiper , SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

import 'swiper/css'

export default function CategorySlider() {
let [category, setCategory] = useState([])

  function getCategorys() {
    axios.get('https://ecommerce.routemisr.com/api/v1/categories')
      .then((response) => {
        setCategory(response.data.data)
      })
      .catch((err) => console.log(err))
  }

  useEffect(() => {
    getCategorys()
  }, [])

  return (
    <div className="container my-4">

      <Swiper
        modules={[Autoplay]}
        spaceBetween={20}
        slidesPerView={2}
        breakpoints={{
          576: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          992: { slidesPerView: 5 },
          1200: { slidesPerView: 6 }
        }}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
      >
     {
      category.map((item)=>{
        return <SwiperSlide key={item._id}>
          <div className="text-center p-2">
            <img src={item.image} alt={item.name} className='w-100 rounded-3 shadow-sm' style={{ height: '190px', objectFit: 'cover' }} />
            <p className='text-dark fw-semibold text-center mt-3 mb-0'>{item.name}</p>
          </div>
        </SwiperSlide>

      })
     }

      </Swiper>

    </div>
  )
}
