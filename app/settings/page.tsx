import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Settings | SaaS App",
};

export default function SettingsPage() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Navbar title="Settings" />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
          <div className="max-w-2xl">
            <div className="rounded-lg bg-white p-6 shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Account Settings
              </h2>

              <div className="space-y-6">
                <div className="border-b border-gray-200 pb-6">
                  <h3 className="text-lg font-medium text-gray-900">
                    Preferences
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Manage your account preferences and notification settings.
                  </p>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h3 className="text-lg font-medium text-gray-900">
                    Billing
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    View and manage your billing information.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    Danger Zone
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Delete your account and all associated data.
                  </p>
                  <button className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700">
                    Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
