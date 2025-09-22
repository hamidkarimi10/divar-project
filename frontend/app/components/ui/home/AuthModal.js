"use client";
import React, { useState } from "react";
import { useAuth } from "./AuthContext";

const AuthModal = ({ onClose }) => {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const { login } = useAuth();

  function getCsrfToken() {
    if (typeof document === "undefined") return null;
    const cookies = document.cookie.split(";").map((c) => c.trim());
    for (const c of cookies) {
      if (c.startsWith("XSRF-TOKEN=")) {
        return decodeURIComponent(c.substring("XSRF-TOKEN=".length));
      }
    }
    return null;
  }

  const sendOtp = async () => {
    setLoading(true);
    setMessage("");

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sanctum/csrf-cookie`, {
        credentials: "include",
      });
      const csrfToken = getCsrfToken();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/send-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-XSRF-TOKEN": csrfToken || "",
          },
          credentials: "include",
          body: JSON.stringify({ mobile }),
        }
      );

      if (!response.ok) {
        throw new Error("خطا در ارسال کد تایید");
      }

      const data = await response.json();
      if (response.ok && data.token) {
        setToken(data.token);
        setStep(2);
        setMessage("کد تایید با موفقیت ارسال شد");
      } else {
        setMessage(data.message || "خطا در ارسال کد تایید");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setLoading(true);
    setMessage("");

    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/sanctum/csrf-cookie`, {
        credentials: "include",
      });
      const csrfToken = getCsrfToken();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/verify-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            "X-XSRF-TOKEN": csrfToken || "",
          },
          credentials: "include",
          body: JSON.stringify({ mobile, otp, token }),
        }
      );

      if (!response.ok) {
        throw new Error("خطا در تایید کد تایید");
      }

      const data = await response.json();
      if (response.ok && data.token) {
        //login
        await login(data.token);
        setMessage("ورود با موفقیت انجام شد");
        setTimeout(() => {
          onClose();
        }, 1000);
      } else {
        setMessage(data.message || "خطا در تایید کد تایید");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 !m-0 flex bg-gray-900/50 items-center justify-center z-[99999]">
        <div className="bg-white rounded-lg p-6 w-96 max-h-96 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-red-700">
              {step === 1 ? "ورود یا ثبت نام" : "تایید شماره موبایل"}
            </h3>
            <button onClick={() => onClose()}>
              <i className="fa fa-times"></i>
            </button>
          </div>

          {step === 1 && (
            <div className="flex flex-col gap-4">
              <input
                type="text"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="شماره موبایل"
                className="border border-gray-300 rounded-md p-2"
              />
              <button
                onClick={sendOtp}
                disabled={loading}
                className="bg-red-700 text-white rounded-md p-2 disabled:opacity-50"
              >
                {loading ? "در حال انتظار..." : "تایید شماره موبایل"}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col gap-4">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="کد تایید"
                className="border border-gray-300 rounded-md p-2"
              />
              <button
                disabled={loading}
                className="bg-red-700 text-white rounded-md p-2 disabled:opacity-50"
                onClick={verifyOtp}
              >
                {loading ? "در حال انتظار..." : "تایید کد تایید"}
              </button>
            </div>
          )}
          {message && (
            <div className="text-center text-green-700 text-sm  mt-4">
              {message}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AuthModal;
