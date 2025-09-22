"use client";
import React, { useState } from "react";
import AuthModal from "./AuthModal";
import { useAuth } from "./AuthContext";

const LoginButton = () => {
  const [showModal, setShowModal] = useState(false);
  const { user, logout } = useAuth();

  return (
    <>
      {user ? (
        <button
          onClick={logout}
          className="flex justify-center items-center bg-gray-700 text-white px-5 py-2 font-bold rounded"
        >
          خروج
        </button>
      ) : (
        <button
          onClick={() => setShowModal(true)}
          className="flex justify-center items-center bg-red-700 text-white px-5 py-2 font-bold rounded"
        >
          ورود
        </button>
      )}
      {showModal && <AuthModal onClose={() => setShowModal(false)} />}
    </>
  );
};

export default LoginButton;
