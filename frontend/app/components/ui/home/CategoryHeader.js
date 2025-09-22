"use client";
import CategoryModal from "./CategoryModal";
import { useState, useEffect } from "react";

function CategoryHeader({ onCategorySelect, selectedCategory }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/categories`,
        {
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error("خطا در دریافت دسته بندی ها");
      }

      const result = await response.json();
      const categories = result.data || [];
      setCategories(categories);
    };
    fetchCategories();
  }, []);

  return (
    <CategoryModal
      categories={categories}
      onCategorySelect={onCategorySelect}
      selectedCategory={selectedCategory}
    />
  );
}

export default CategoryHeader;
