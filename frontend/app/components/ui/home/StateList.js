import StateModal from "./StateModal";

async function StateList() {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/states`,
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
    const states = result.data || [];
    return <StateModal states={states} />;
  } catch (error) {
    console.log(error);
    return <div className="text-red-500">خطا در دریافت محله ها</div>;
  }
}

export default StateList;
