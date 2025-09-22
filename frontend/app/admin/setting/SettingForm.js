"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const SettingForm = ({ setting }) => {
  const [title, setTitle] = useState(setting?.title || "");
  const [description, setDescription] = useState(setting?.description || "");
  const [logo, setLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState(
    setting?.logo ? `${process.env.NEXT_PUBLIC_API_URL}/${setting.logo}` : ""
  );
  const [favicon, setFavicon] = useState(null);
  const [iconPreview, setIconPreview] = useState(
    setting?.favicon
      ? `${process.env.NEXT_PUBLIC_API_URL}/${setting.favicon}`
      : ""
  );
  const [email, setEmail] = useState(setting?.email || "");
  const [phone, setPhone] = useState(setting?.phone || "");
  const [keywords, setKeywords] = useState(setting?.keywords || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [csrfToken, setCsrfToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/sanctum/csrf-cookie`,
          {
            method: "GET",
            credentials: "include",
          }
        );
        console.log(`وضعیت توکن`, response.status);

        const token = document.cookie
          .split("; ")
          .find((row) => row.startsWith("XSRF-TOKEN="))
          ?.split("=")[1];
        if (token) {
          setCsrfToken(token);
        }
      } catch (err) {
        setError(`خطایی در دریافت CSRF`);
        console.log("خطا", err.message);
      }
    };
    fetchCsrfToken();
  }, []);

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLogo(file);
      setLogoPreview(URL.createObjectURL(file));
    }
  };
  const handleIconChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFavicon(file);
      setIconPreview(URL.createObjectURL(file));
    }
  };

  const validateForm = () => {
    if (title.length < 2 || title.length > 255) {
      setError("عنوان باید بین ۲ تا ۱۲۰ کاراکتر باشد");
      return false;
    }
    if (description.length < 2 || description.length > 255) {
      setError("توضیحات باید بین ۲ تا ۲۵۵ کاراکتر باشد");
      return false;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("ایمیل نامعتبر است");
      return false;
    }
    if (phone && phone.length > 255) {
      setError("شماره تلفن باید کمتر از ۲۵۵ کاراکتر باشد");
      return false;
    }
    if (keywords.length < 2 || keywords.length > 255) {
      setError("کلمات کلیدی باید بین ۲ تا ۲۵۵ کاراکتر باشد");
      return false;
    }

    if (logo && logo.size > 2 * 1024 * 1024) {
      setError("حجم لوگو باید کمتر از ۲ مگابایت باشد");
      return false;
    }
    if (favicon && favicon.size > 2 * 1024 * 1024) {
      setError("حجم Icon باید کمتر از ۲ مگابایت باشد");
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!csrfToken) {
      setError("خطا در دریافت csrf");
      return;
    }

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    const formData = new FormData();
    formData.append("_method", "PUT");
    formData.append("title", title || "");
    formData.append("description", description || "");
    formData.append("email", email || "");
    formData.append("phone", phone || "");
    formData.append("keywords", keywords || "");
    if (logo) formData.append("logo", logo);
    if (favicon) formData.append("favicon", favicon);

    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/setting/${setting.id}`,
        {
          method: "POST",
          headers: {
            "X-XSRF-TOKEN": csrfToken,
            Accept: "application/json",
          },
          credentials: "include",
          body: formData,
        }
      );

      const result = await res.json();

      if (!res.ok) {
        if (res.status === 419) {
          throw new Error("خطا در توکن csrf");
        }
        if (res.status === 403) {
          throw new Error("شما دسترسی لازم برای این عملیات را ندارید");
        }
        if (res.status === 422) {
          throw new Error(result.message || "خطا در اعتبارسنجی اطلاعات");
        }

        throw new Error("خطایی رخ داده است");
      }

      setLogoPreview(
        result.logo ? `${process.env.NEXT_PUBLIC_API_URL}/${result.logo}` : ""
      );
      setIconPreview(
        result.favicon
          ? `${process.env.NEXT_PUBLIC_API_URL}/${result.favicon}`
          : ""
      );

      setSuccess("تنظیمات با موفقیت ویرایش شد");
      setTimeout(() => {
        router.refresh();
      }, 1000);
    } catch (error) {
      setError(error.message || "خطا در ارسال اطلاعات");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                عنوان سایت
              </label>
              <input
                type="text"
                id="name"
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                placeholder="عنوان"
                required
              />
              <p className="mt-1 text-xs text-gray-500">حداکثر ۲۵۵ کاراکتر</p>
            </div>
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                توضیحات سایت
              </label>
              <textarea
                type="text"
                onChange={(e) => setDescription(e.target.value)}
                value={description}
                id="description"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                placeholder="توضیحات دسته بندی"
                required
              ></textarea>
              <p className="mt-1 text-xs text-gray-500">بین ۲ تا ۵۰۰ کاراکتر</p>
            </div>
            <div className="flex">
              <div className="w-1/2">
                <label
                  htmlFor="icon"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  ایمیل
                </label>
                <input
                  type="text"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                  placeholder="ایمیل"
                  required
                />
              </div>

              <div className="w-1/2">
                <label
                  htmlFor="icon"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  شماره
                </label>
                <input
                  type="text"
                  onChange={(e) => setPhone(e.target.value)}
                  value={phone}
                  id="phone"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                  placeholder="شماره"
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                کلمات کلیدی
              </label>
              <input
                type="text"
                id="name"
                onChange={(e) => setKeywords(e.target.value)}
                value={keywords}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                placeholder="کلمات کلیدی"
                required
              />
              <p className="mt-1 text-xs text-gray-500">حداکثر ۲۵۵ کاراکتر</p>
            </div>
            <div>
              <label
                htmlFor="logo"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                لوگو
              </label>
              <input
                type="file"
                id="logo"
                onChange={handleLogoChange}
                accept="image/*"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
              />
              {logoPreview && (
                <Image
                  src={logoPreview}
                  alt="Logo Preview"
                  width={100}
                  height={100}
                  className="mt-2 rounded-md"
                  onError={() => setLogoPreview("")}
                />
              )}
            </div>{" "}
            <div>
              <label
                htmlFor="icon"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                آیکون
              </label>
              <input
                type="file"
                id="icon"
                onChange={handleIconChange}
                accept="image/*"
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
              />
              {iconPreview && (
                <Image
                  src={iconPreview}
                  alt="Icon Preview"
                  width={100}
                  height={100}
                  className="mt-2 rounded-md"
                  onError={() => setIconPreview("")}
                />
              )}
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-100 border-red-400 text-red-700 rounded-md">
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-100 border-green-400 text-green-700 rounded-md">
              {success}
            </div>
          )}

          <div className="flex justify-start">
            <button
              onClick={handleSubmit}
              disabled={loading || !csrfToken}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "در حال ارسال" : "بروز رسانی"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default SettingForm;
