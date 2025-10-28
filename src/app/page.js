import ContactPromo from "@/components/templates/homeDetailes/ContactPromo/ContactPromo";
import Features from "@/components/templates/homeDetailes/Features";
import HeroBanner from "@/components/templates/homeDetailes/HeroBanner/HeroBanner";
import WhyTorino from "@/components/templates/homeDetailes/WhyTorino/WhyTorino";
import SearchForm from "@/components/templates/searchForm";
import TourList from "@/components/templates/Tours";
import { serverFetch } from "@/core/services/http";



export default async function Home({ searchParams }) {
  const data = await serverFetch("/tour", searchParams, { cache: "no-store" });

  return (
    <>
      <main>
        <div></div>
        <div>
          <HeroBanner />

          <SearchForm />
          <TourList tourData={data} />
          <ContactPromo />
          <WhyTorino />
          <Features />
        </div>
      </main>
    </>
  );
}
