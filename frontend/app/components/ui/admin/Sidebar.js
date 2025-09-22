import Link from "next/link";
import React from "react";

const Sidebar = () => {
  return (
    <nav className="flex flex-col mt-3 space-y-4">
      <Link
        href="/admin"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-home"></i>
        <span>داشبورد</span>
      </Link>
      <Link
        href="/admin/ads"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-ra"></i>
        <span>آگهی ها</span>
      </Link>{" "}
      <Link
        href="/admin/category"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-ra"></i>
        <span>دسته بندی ها</span>
      </Link>{" "}
      <Link
        href="/admin/category-attribute"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-skyatlas"></i>
        <span>ویژگی دسته ها</span>
      </Link>
      <Link
        href="/admin/category-value"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-krw"></i>
        <span>مقادیر ویژگی دسته ها</span>
      </Link>
      <Link
        href="/admin/state"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-location-arrow"></i>
        <span>مناطق</span>
      </Link>
      <Link
        href="/admin/menu"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-adjust"></i>
        <span>منو ها</span>
      </Link>
      <Link
        href="/admin/page"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-paperclip"></i>
        <span>صفحه ها</span>
      </Link>
      <Link
        href="/admin/setting"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-cog"></i>
        <span>تنظیمات</span>
      </Link>
      <Link
        href="/admin/user"
        className="text-[var(--text-color)] flex items-center space-x-2 space-x-reverse p-2 hover:bg-[var(--hover-bg)] rounded-md transition-all"
      >
        <i className="fa fa-ravelry"></i>
        <span>کاربران</span>
      </Link>
    </nav>
  );
};

export default Sidebar;
