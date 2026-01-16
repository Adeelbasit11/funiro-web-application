import React from "react";
import "./Inspiration.css";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const Inspiration = () => {
  return (
    <section className="inspiration">
      {/* LEFT CONTENT */}
      <div className="inspiration-left">
        <h2>
          50+ Beautiful rooms <br /> inspiration
        </h2>
        <p>
          Our designer already made a lot of beautiful prototipe of rooms that
          inspire you
        </p>
        <button>Explore More</button>
      </div>

      {/* RIGHT SLIDER */}
      <div className="inspiration-right">
        <Swiper
          modules={[Navigation, Pagination]}
          slidesPerView={1.2}
          spaceBetween={20}
          navigation
          pagination={{ clickable: true }}
          className="room-slider"
        >
          <SwiperSlide>
            <div className="slide-card">
              <img src="/I2.png" alt="room" />
              <div className="slide-info">
                <span>01 — Bed Room</span>
                <h4>Inner Peace</h4>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide-card">
              <img src="/room2.jpg" alt="room" />
              <div className="slide-info">
                <span>02 — Bed Room</span>
                <h4>Inner Peace</h4>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div className="slide-card">
              <img src="/room3.jpg" alt="room" />
                <div className="slide-info">
                    <span>03 — Living Room</span>
                    <h4>Modern Life</h4>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default Inspiration;
