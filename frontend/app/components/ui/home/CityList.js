"use client";
import CityModal from "./CityModal";
import { useState, useEffect } from "react";

function CityList({ onCitySelect, selectedCity }) {
  const [cities, setCities] = useState([]);

  useEffect(() => {
    const fetchCities = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/cities`,
        {
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("خطا در دریافت محله ها");
      }

      const result = await response.json();
      const cities = result.data || [];
      setCities(cities);
    };
    fetchCities();
  }, []);

  return (
    <CityModal
      cities={cities}
      onCitySelect={onCitySelect}
      selectedCity={selectedCity}
    />
  );
}

export default CityList;
