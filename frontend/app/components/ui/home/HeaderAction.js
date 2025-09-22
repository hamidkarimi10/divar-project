"use client";
import React from "react";
import LoginButton from "./LoginButton";
import { useAuth } from "./AuthContext";
import Link from "next/link";

const HeaderAction = () => {
  const { user } = useAuth();
  return (
    <>
      {user && (
        <section className="hidden lg:flex text-gray-500">
          <Link
            href="/ads/create"
            className="flex justify-center items-center bg-red-700 text-white px-5 py-2 font-bold rounded"
          >
            ثبت آگهی
          </Link>
        </section>
      )}
      <section className="hidden lg:flex text-gray-500">
        <LoginButton />
      </section>
    </>
  );
};

export default HeaderAction;
