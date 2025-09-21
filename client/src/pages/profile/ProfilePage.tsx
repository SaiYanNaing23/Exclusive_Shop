import { useAuth } from "@/contexts/AuthContext";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">My Profile</h1>
          
          {/* User Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Name</label>
                  <p className="mt-1 text-sm text-gray-900">{user?.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <p className="mt-1 text-sm text-gray-900">{user?.email || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone</label>
                  <p className="mt-1 text-sm text-gray-900">{user?.phone || 'Not provided'}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium text-gray-900 mb-4">Account Settings</h2>
              <div className="space-y-4">
                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors">
                  Edit Profile
                </button>
                <button className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700 transition-colors">
                  Change Password
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          {/* Order History Section */}
          <div className="border-t pt-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Order History</h2>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-gray-500">No orders yet</p>
              <button className="mt-2 text-red-600 hover:text-red-500 font-medium">
                Start Shopping
              </button>
            </div>
          </div>

          {/* Favorites Section */}
          <div className="border-t pt-8 mt-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Favorites</h2>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-gray-500">No favorites yet</p>
              <button className="mt-2 text-red-600 hover:text-red-500 font-medium">
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}