import TourCard from "@/components/templates/Tours/TourCard";
import { serverFetch } from "@/core/services/http";

async function TourDetails({ params }) {
  const tour = await serverFetch(`/tour/${params.id}`, null, {
    cache: "no-store",
  });

  if (!tour) {
    return <div>تور یافت نشد</div>;
  }

  return <TourCard tour={tour} />;
}

export default TourDetails;
