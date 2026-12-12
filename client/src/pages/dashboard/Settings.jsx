import { useState } from "react";
import { useNavigate } from "react-router";
import { User, ShieldCheck, LogOut, LoaderCircle } from "lucide-react";

import DashboardLayout from "../../components/layout/DashboardLayout";
import useAuth from "../../hooks/useAuth";

const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      setError("");

      await logout();
      navigate("/login");
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to log out."
      );
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-4xl space-y-6">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Settings
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your account and session.
          </p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Account Information */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3">
              <User size={22} className="text-indigo-600" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Account Information
              </h2>
              <p className="text-sm text-gray-500">
                Your currently signed-in account.
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-gray-100 pt-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase text-gray-400">Name</p>
                <p className="mt-2 break-words text-sm text-gray-800">{user?.name || "Not available"}</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-gray-400">Email</p>
                <p className="mt-2 break-all text-sm text-gray-800">{user?.email || "Not available"}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-green-50 p-3">
              <ShieldCheck size={22} className="text-green-600" />
            </div>

            <div>
              <h2 className="font-semibold text-gray-900">
                Security
              </h2>
              <p className="text-sm text-gray-500">
                Your session is managed through secure authentication cookies.
              </p>
            </div>
          </div>
        </section>

        {/* Logout */}
        <section className="rounded-2xl border border-red-100 bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-gray-900">
            Sign Out
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Sign out of your current QueryPilot account.
          </p>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loggingOut ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <LogOut size={17} />
            )}

            {loggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </section>

      </div>
    </DashboardLayout>
  );
};

export default Settings;