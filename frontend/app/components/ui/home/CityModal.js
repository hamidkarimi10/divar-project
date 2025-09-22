"use client";
import React, { useState } from "react";

const CityModal = ({ cities, onCitySelect, selectedCity }) => {
  const [showModal, setShowModal] = useState(false);

  const handleCitySelect = (cityName) => {
    if (onCitySelect) {
      onCitySelect(cityName);
    }
    setShowModal(false);
  };

  return (
    <>
      <div
        className="flex items-center space-x-reverse space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
        onClick={() => setShowModal(true)}
      >
        <i className="fa fa-map-marker text-xl text-gray-500"></i>
        <p>{selectedCity || "انتخاب شهر"}</p>
        <i className="fa fa-angle-down text-xl text-gray-500"></i>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99999]">
          <div className="bg-white rounded-lg p-6 w-96 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">انتخاب شهر</h3>
              <button onClick={() => setShowModal(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>

            <div className="space-y-2">
              {cities.length === 0 ? (
                <div className="text-center text-gray-500">شهر ای یافت نشد</div>
              ) : (
                cities.map((city, index) => (
                  <button
                    key={index}
                    className="w-full text-start py-2 ps-3 hover:text-gray-400 text-sm hover:border-blue-500 rounded transition-colors cursor-pointer"
                    onClick={() => handleCitySelect(city.name)}
                  >
                    {city.name}
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CityModal;
