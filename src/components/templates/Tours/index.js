"use client";

import Link from "next/link";
import styles from "./TourList.module.css";

function TourList({ tourData }) {
  if (!tourData?.length) return <p className="text-center py-8 text-gray-500">تور یافت نشد</p>;
  
  return (
    <main>
      <h2 className={styles.mainTitle}>تورهای پیشنهادی</h2>
      <div className={styles.grid}>
        {tourData.map((tour) => (
          <TourCard key={tour.id} tour={tour} styles={styles} />
        ))}
      </div>
    </main>
  );
}

function TourCard({ tour, styles }) {
  const {
    id,
    title,
    image,
    startDate,
    endDate,
    price,
    availableSeats,
    insurance,
    options = [],
  } = tour;

  const start = new Date(startDate);
  const end = new Date(endDate);
  const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

  const monthNames = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];
  const month = monthNames[start.getMonth()];

  const hasHotel = options.some(
    (opt) => opt.includes("هتل") || opt.includes("hotel")
  );
  const hotelText = hasHotel ? "با هتل" : "بدون هتل";

  const formattedPrice = new Intl.NumberFormat("fa-IR").format(price);
  const imageUrl = image || "/images/logo.svg";

  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={imageUrl} 
          alt={title} 
          className={styles.image} 
        />
        
        <div className={styles.overlay}>
          <span className={styles.seats}>
            {availableSeats} صندلی باقیمانده
          </span>
          {insurance && (
            <span className={styles.insurance}>بیمه</span>
          )}
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>

        <div className={styles.details}>
          <div className={styles.description}>
            {month} ماه . {duration} روزه - {hotelText}
          </div>
        </div>

        <div className={styles.divider}></div>

        <div className={styles.footer}>
          <Link
            href={`/tours/${tour?.id}`}
            className={styles.reserveButton}
          >
            رزرو تور
          </Link>
          <span className={styles.price}>{formattedPrice} تومان</span>
        </div>
      </div>
    </div>
  );
}

export default TourList;