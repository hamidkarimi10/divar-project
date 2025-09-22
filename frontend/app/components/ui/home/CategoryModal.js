"use client";
import React, { useState } from "react";

const CategoryModal = ({ categories, onCategorySelect, selectedCategory }) => {
  const [showModal, setShowModal] = useState(false);

  const handleCategorySelect = (categoryName) => {
    if (onCategorySelect) {
      onCategorySelect(categoryName);
    }
    setShowModal(false);
  };

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="flex justify-center items-center space-x-3 space-x-reverse text-gray-500 hover:text-blue-600 transition-colors"
      >
        <p>{selectedCategory || "انتخاب دسته بندی"}</p>
        <i className="fa fa-angle-down text-xl text-gray-500"></i>
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[99999]">
          <div className="bg-white rounded-lg p-6 w-96 max-h-96 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">انتخاب دسته بندی</h3>
              <button onClick={() => setShowModal(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>

            <div className="space-y-2">
              {categories.length === 0 ? (
                <div className="text-center text-gray-500">
                  دسته بندی ای یافت نشد
                </div>
              ) : (
                <>
                  <button
                    onClick={() => handleCategorySelect("همه")}
                    className="w-full text-right py-2 px-3 hover:bg-gray-100 rounded transition-colors text-sm flex items-center space-x-reverse space-x-2"
                  >
                    <i className={`fa fa-home`}></i>
                    <p>همه</p>
                  </button>
                  {categories.map((category, index) => (
                    <div key={index}>
                      <button
                        onClick={() => handleCategorySelect(category.name)}
                        className="w-full text-right py-2 px-3 hover:bg-gray-100 rounded transition-colors text-sm flex items-center space-x-reverse space-x-2"
                      >
                        <i className={`fa fa-${category.icon}`}></i>
                        <p>{category.name}</p>
                      </button>

                      {category.children && (
                        <div className="mr-6 space-y-1">
                          {(() => {
                            try {
                              const children =
                                typeof category.children === "string"
                                  ? JSON.parse(category.children)
                                  : category.children;

                              if (
                                Array.isArray(children) &&
                                children.length > 0
                              ) {
                                return children.map((child, index) => (
                                  <button
                                    key={index}
                                    onClick={() =>
                                      handleCategorySelect(child.name)
                                    }
                                    className="w-full text-right py-2 px-3 hover:bg-gray-100 rounded transition-colors text-sm flex items-center space-x-reverse space-x-2"
                                  >
                                    <i className={`fa fa-${child.icon}`}></i>
                                    <p>{child.name}</p>
                                  </button>
                                ));
                              }
                              return null;
                            } catch (error) {
                              console.log(error);
                            }
                          })()}
                        </div>
                      )}
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CategoryModal;
