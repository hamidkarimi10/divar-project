"use client";
import Image from "next/image";
import Link from "next/link";
import { useFilters } from "./FilterProvider";
import { useEffect, useState, useMemo } from "react";

function AdvertisementList() {
  const { filters } = useFilters();

  const [advertisements, setAdvertisements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdvertisements = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/advertisements`,
        {
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("خطا در دریافت آگهی ها");
      }

      const result = await response.json();
      const activeAdvertisements = result.data.filter((ad) => ad.status == 1);
      setAdvertisements(activeAdvertisements);
      setLoading(false);
    };
    fetchAdvertisements();
  }, []);

  const filteredAds = useMemo(() => {
    return advertisements.filter((ad) => {
      if (
        filters.city &&
        ad.city?.name !== filters.city &&
        filters.city !== "تهران"
      ) {
        return false;
      }
      if (
        filters.category &&
        ad.category?.name !== filters.category &&
        filters.category !== "همه"
      ) {
        return false;
      }
      if (
        filters.search &&
        !ad.title.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [advertisements, filters]);

  const converterToJalali = (date) => {
    const dateObject = new Date(date);
    const jalaliDate = new Date(
      dateObject.getTime() + dateObject.getTimezoneOffset() * 60000
    );
    return jalaliDate.toLocaleDateString("fa-IR");
  };

  if (loading) {
    return <div>در حال دریافت آگهی ها...</div>;
  }

  if (loading) {
    return <div>در حال دریافت آگهی ها...</div>;
  }
  return (
    <section className="flex flex-wrap">
      {filteredAds.length === 0 ? (
        <div>هیچ آگهی ای یافت نشد</div>
      ) : (
        filteredAds.map((advertisement, index) => (
          <article key={index} className="w-full md:w-1/2 xl:w-1/3">
            <div className="border flex justify-between p-3 rounded m-2">
              <section>
                <div className="mb-8">
                  <h6>
                    <Link href={`/ads/${advertisement.id}`}>
                      {advertisement.title}
                    </Link>
                  </h6>
                </div>
                <div className="mb-1 text-sm text-gray-500">
                  <h6>{advertisement.category.name}</h6>
                </div>
                <div className="mb-1 text-sm text-gray-500">
                  <h6>
                    {advertisement.price
                      ? parseFloat(advertisement.price).toLocaleString() +
                        " تومان"
                      : "-"}
                  </h6>
                </div>
                <div className="mb-1 text-sm text-gray-500 flex space-x-1 space-x-reverse">
                  <h6 className="text-red-700">
                    {advertisement.is_special ? "ویژه" : ""}
                  </h6>
                  <h6>{converterToJalali(advertisement.created_at)}</h6>
                </div>
              </section>

              <section>
                <Image
                  src={`${process.env.NEXT_PUBLIC_API_URL}/${advertisement.image.indexArray.medium}`}
                  width={130}
                  height={130}
                  alt="ads"
                />
              </section>
            </div>
          </article>
        ))
      )}
    </section>
  );
}
export default AdvertisementList;
