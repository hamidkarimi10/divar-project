async function MenuList() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/menus`,
      {
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      throw new Error("خطا در دریافت منو ها");
    }

    const result = await response.json();
    const menus = result.data || [];
    return (
      <ul className="flex flex-wrap space-x-4 space-x-reverse  space-y-4 space-y-reverse">
        {menus.map((menu, index) => (
          <li key={index}>
            <a href="" className="text-sm text-gray-500">
              {menu.title}
            </a>
          </li>
        ))}
      </ul>
    );
  } catch (error) {
    console.log(error);
    return <div className="text-red-500">خطا در دریافت منو ها</div>;
  }
}

export default MenuList;
