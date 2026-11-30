/* eslint-disable no-unused-vars */

import { useEffect, useState } from 'react'
import axios from 'axios'
import { Swiper , SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'

// CSS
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

      <h4 className="mb-3">Shop Popular Category</h4>

<Swiper
        modules={[Autoplay]}
        spaceBetween={50}
        slidesPerView={6}
        autoplay={{ delay: 1000 }}
        loop={true}
      >
     {
      category.map((item)=>{
        return <SwiperSlide>
          <img src={item.image} alt="" className='w-100' style={{ height: '150px', objectFit: 'cover' }} />
          <p className='text-center mt-2'>{item.name}</p>
        </SwiperSlide>

      })
     }

      </Swiper>

    </div>
  )
}

