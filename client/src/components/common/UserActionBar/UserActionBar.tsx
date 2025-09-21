import SearchInput from "./SearchInput";
import { Heart, ShoppingCart, User, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import IconButton from "../IconButton";
import { useAuth } from "@/contexts/AuthContext";

export default function UserActionBar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  return (
    <>
      <div className="flex justify-between items-center w-full gap-4">
        <SearchInput className="w-80" />
        
        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <IconButton
              icon={<Heart className="w-6 h-6 text-slate-700" />}
              badgeValue={3}
              ariaLabel="Wishlist"
              onClick={() => alert("Go to wishlist")}
            />
            <IconButton
              icon={<ShoppingCart className="w-6 h-6 text-slate-700" />}
              badgeValue={5}
              ariaLabel="Cart"
              onClick={() => alert("Go to cart")}
            />
            <div className="flex items-center gap-2">
              <div className="flex flex-col text-right">
                <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                <span className="text-xs text-gray-500">{user?.email || user?.phone}</span>
              </div>
              <IconButton
                icon={<User className="w-6 h-6 text-slate-700" />}
                ariaLabel="Profile"
                onClick={handleProfileClick}
              />
              <IconButton
                icon={<LogOut className="w-5 h-5 text-slate-700" />}
                ariaLabel="Logout"
                onClick={handleLogout}
              />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
