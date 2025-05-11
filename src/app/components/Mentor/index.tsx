"use client";
import styles from "./mentor.module.scss";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

export default function Mentor() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>
            Learn from experienced mentors & tutors
          </h2>
          <p className={styles.p}>
            Gain knowledge and skills from Industry Experts
          </p>
        </div>
        <Swiper
          spaceBetween={10}
          slidesPerView={4}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          <SwiperSlide>
            <div className={styles.card}>
              <Image
                src="/images/ogundele.png"
                alt="Image"
                width={266}
                height={295}
              />
              <h6>Ogundele Israel</h6>
              <p>Senior Software Engineer</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={styles.card}>
              <Image
                src="/images/jesumbo.svg"
                alt="Image"
                width={266}
                height={405}
              />
              <h6>Ogundele Israel</h6>
              <p>Senior Software Engineer</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={styles.card}>
              <Image
                src="/images/oyefeso.png"
                alt="Image"
                width={266}
                height={295}
              />
              <h6>Ogundele Israel</h6>
              <p>Senior Software Engineer</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className={styles.card}>
              <Image
                src="/images/sukanmi.png"
                alt="Image"
                width={266}
                height={295}
              />
              <h6>Ogundele Israel</h6>
              <p>Senior Software Engineer</p>
            </div>
          </SwiperSlide>
          ...
        </Swiper>
      </div>
    </section>
  );
}
