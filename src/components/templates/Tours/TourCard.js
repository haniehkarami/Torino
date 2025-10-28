
import {
  FaUser,
  FaMap,
  FaStar,
  FaCalendarAlt,
  FaShieldAlt,
} from "react-icons/fa";
import { PiMapPinSimpleArea } from "react-icons/pi";
import { BsTrainFrontFill } from "react-icons/bs";
import { MdPeopleAlt } from "react-icons/md";
import styles from "./TourCard.module.css";
import ReserveButton from "@/components/atoms/ReservButton";

export default function TourCard({ tour }) {
  const {
    id,
    title,
    image,
    origin,
    destination,
    startDate,
    endDate,
    price,
    availableSeats,
    insurance,
    fleetVehicle,
  } = tour;

  const start = new Date(startDate);
  const end = new Date(endDate);
  const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

  return (
    <div className={styles.container}    style={{ 
        margin: '40px auto 80px',
        width: '1150px',
        height: '430px'
      }}>
      {/* هدر */}
      <div className={styles.header}>
        <div className={styles.imageContainer}>
          <img src={image} alt={title} />
        </div>
        
        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>
          <h5 className={styles.duration}>
            {duration} روز {duration - 1} شب
          </h5>
          
          <div className={styles.features}>
            <div className={styles.featureItem}>
              <FaUser />
              <span>تورلیدر از مبدا</span>
            </div>
            <div className={styles.featureItem}>
              <FaMap />
              <span>برنامه سفر</span>
            </div>
            <div className={styles.featureItem}>
              <FaStar />
              <span>تضمین کیفیت</span>
            </div>
          </div>
          
          <div className={styles.footer}>
            
            <span className={styles.price}>{price?.toLocaleString()} تومان</span>
        <ReserveButton id={tour.id}/>  </div>
        </div>
      </div>

      {/* فوتر */}
      <div className={styles.footerGrid}>
        <div className={styles.footerItem}>
          <span className={styles.footerIcon}>
            <PiMapPinSimpleArea />
            مبدا
          </span>
          <span className={styles.footerData}>{origin?.name}</span>
        </div>
        
        <div className={styles.footerItem}>
          <span className={styles.footerIcon}>
            <FaCalendarAlt />
            تاریخ رفت
          </span>
          <span className={styles.footerData}>
            {new Date(startDate).toLocaleDateString('fa-IR')}
          </span>
        </div>
        
        <div className={styles.footerItem}>
          <span className={styles.footerIcon}>
            <FaCalendarAlt />
            تاریخ برگشت
          </span>
          <span className={styles.footerData}>
            {new Date(endDate).toLocaleDateString('fa-IR')}
          </span>
        </div>
        
        <div className={styles.footerItem}>
          <span className={styles.footerIcon}>
            <BsTrainFrontFill />
            حمل و نقل
          </span>
          <span className={styles.footerData}>{fleetVehicle}</span>
        </div>
        
        <div className={styles.footerItem}>
          <span className={styles.footerIcon}>
            <MdPeopleAlt />
            ظرفیت
          </span>
          <span className={styles.footerData}>{availableSeats} نفر</span>
        </div>
        
        <div className={styles.footerItem}>
          <span className={styles.footerIcon}>
            <FaShieldAlt />
            بیمه
          </span>
          <span className={styles.footerData}>{insurance ? "دارد" : "ندارد"}</span>
        </div>
      </div>
    </div>
  );
}