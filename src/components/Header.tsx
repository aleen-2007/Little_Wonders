import { Bell, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useToggle from "../hooks/useToggle";
const Header = () => {
  const {
    value: showNotifications,
    toggle: toggleNotifications,
    close: closeNotifications,
  } = useToggle(false);
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const userName = localStorage.getItem("userName") || "Master Potter";
  return (
    <header className="bg-neutral flex items-center z-10 justify-between py-4 px-6 font-bold fixed top-0 w-full ">
      {/* div for the elements on the top-left on the header */}
      <div className="items-center flex gap-5 ">
        <h2 className="font-header text-primary text-2xl px-8">
          Little Wonders
        </h2>
        <span className="text-xs font-body font-medium text-darkText">
          Artisan Studio Portal
        </span>
      </div>

      {/* div for the elements on the top-right on the header */}
      <div className="flex items-center gap-5">
        <span className="text-xs font-body font-medium text-darkText">
          Oakhaven Ceramics • Studio Active
        </span>
        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            onClick={toggleNotifications}
            className="flex items-center justify-center cursor-pointer"
          >
            <Bell className="w-5 h-5 text-primary" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-3 w-64 bg-neutral border border-gray-200 rounded-xl shadow-lg p-3 z-50 text-xs font-normal text-darkText">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-gray-200 font-semibold">
                <span>Notifications</span>
                <button
                  type="button"
                  onClick={closeNotifications}
                  className="cursor-pointer text-darkText/70 hover:text-darkText"
                >
                  X
                </button>
              </div>
              <p className="py-1">New order received</p>
              <p className="py-1">Payout batch ready</p>
            </div>
          )}
        </div>
        <button
          className="flex self-center items-center gap-1 bg-primary text-neutral rounded-3xl text-xs px-3 py-1 cursor-pointer font-medium transition duration-150 hover:bg-primary/70"
          onClick={() => navigate("/add-product")}
        >
          <Plus className="w-3 h-3" />
          <span className="font-body">New Creation</span>
        </button>

        <div>
          {isLoggedIn ? (
            <button
              type="button"
              className="flex gap-2 rounded-2xl justify-between text-xs border-2 border-gray-300 px-3 py-0.5 transition duration-150 hover:border-primary"
            >
              <img
                src="images/cat.JPG"
                alt={userName}
                className="size-6 rounded-full"
              />
              <span className="flex font-body text-primary self-center">
                {userName}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="flex items-center rounded-2xl text-xs border-2 border-primary text-primary px-4 py-1 font-body transition duration-150 hover:bg-primary hover:text-neutral cursor-pointer"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
