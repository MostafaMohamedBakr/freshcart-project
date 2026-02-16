"use client";

import { useState } from "react";

export default function ChangePasswordPage() {
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");

  const handleUpdatePassword = async (
    formData: FormData
  ): Promise<void> => {
    setLoading(true);
    setMessage("");

    const currentPassword = formData.get("currentPassword") as string;
    const password = formData.get("password") as string;
    const rePassword = formData.get("rePassword") as string;

    if (!currentPassword || !password || !rePassword) {
      setMessage("All fields are required");
      setLoading(false);
      return;
    }

    if (password !== rePassword) {
      setMessage("Passwords do not match");
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem("userToken");

      if (!token) {
        setMessage("You are not logged in");
        setLoading(false);
        return;
      }

      const res = await fetch(
        "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            token ,
          },
          body: JSON.stringify({
            currentPassword,
            password,
            rePassword,
          }),
        }
      );

      const data: { message?: string } = await res.json();

      if (res.ok) {
        setMessage("Password updated successfully");
      } else {
        setMessage(data.message || "Something went wrong");
      }
    } catch (error) {
      setMessage("Server error, please try again");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
        <h1 className="text-2xl font-bold text-emerald-600 mb-6 text-center">
          change password
        </h1>

        <form action={handleUpdatePassword} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold mb-2">
              current password
            </label>
            <input
              name="currentPassword"
              type="password"
              required
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              new password
            </label>
            <input
              name="password"
              type="password"
              required
              className="w-full border p-3 rounded-xl"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
             confirm new password
            </label>
            <input
              name="rePassword"
              type="password"
              required
              className="w-full border p-3 rounded-xl"
            />
          </div>

          {message && (
            <p
              className={`text-sm font-bold text-center ${
                message.includes("successfully")
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              {message}
            </p>
          )}

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold disabled:bg-gray-300"
          >
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}