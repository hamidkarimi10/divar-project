async function CategoryList() {
  try {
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
    return (
      <section className="space-y-5">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex items-center space-x-reverse space-x-2 text-gray-600"
          >
            <i className={`fa fa-${category.icon}`}></i>
            <p>{category.name}</p>
          </div>
        ))}
      </section>
    );
  } catch (error) {
    console.log(error);
    return <div className="text-red-500">خطا در دریافت دسته بندی ها</div>;
  }
}

export default CategoryList;
