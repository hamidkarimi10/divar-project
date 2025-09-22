import React from "react";
import Link from "next/link";
import SettingForm from "./SettingForm";

const SettingPage = async () => {
  let setting;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/admin/setting`,
      {
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error("خطا در دریافت اطلاعات");
    }

    setting = await res.json();
  } catch (err) {
    console.log(err);
  }
  return (
    <div className="w-full p-4">
      <h1 className="text-2xl mb-4">تنظیمات</h1>
      <SettingForm setting={setting} />
    </div>
  );
};

export default SettingPage;
