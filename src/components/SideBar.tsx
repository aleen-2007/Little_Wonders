import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { BadgeCheck, X } from "lucide-react";

const workspaceItems = [
  { label: "Overview & Stats", path: "/overview" },
  { label: "Products & Inventory", path: "/products" },
  { label: "Add Handcrafted Creation", path: "/add-product" },
  { label: "Orders & Dispatches", path: "/orders" },
  { label: "Atelier Profile", path: "/profile" },
  { label: "Payouts & Studio Earnings", path: "/earnings" },
];

const platformItems = [
  { label: "Platform Governance", path: "/admin-dashboard" },
  { label: "Craftique Storefront", path: "/storefront" },
];

const SideBar = ({ isOpen = false, onClose }: any) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (onClose) onClose();
  }, [location.pathname, onClose]);

  const handleNavigate = (path: string) => {
    navigate(path);
    if (onClose) onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed top-0 right-0 bottom-0 left-0 bg-black/40 z-30 md:hidden transition-opacity"
          aria-hidden="true"
        />
      )}

      <aside
        className={`flex flex-col justify-between fixed top-0 left-0 bottom-0 z-40 w-64 max-w-[82vw] bg-greish text-darkText p-5 sm:p-6 overflow-y-auto transition-transform duration-200 ease-out md:translate-x-0 ${
          isOpen ? "translate-x-0 shadow-xl" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-5 min-w-0">
          <div className="flex items-center justify-between mt-14 md:mt-12">
            <span className="text-darkText/60 text-xs font-semibold tracking-wider">
              ARTISAN WORKSPACE
            </span>

            {onClose && (
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={onClose}
                className="md:hidden inline-flex items-center justify-center p-1.5 rounded-lg text-darkText/70 hover:bg-primary/10 hover:text-darkText transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <nav
            aria-label="Workspace navigation"
            className="text-darkText text-sm font-body font-semibold flex flex-col gap-1.5"
          >
            {workspaceItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavigate(item.path)}
                  className={`text-left px-3.5 py-2.5 rounded-2xl transition cursor-pointer ${
                    isActive
                      ? "bg-primary text-neutral"
                      : "hover:bg-primary/5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            <span className="text-darkText/60 text-xs mt-4 mb-1 font-semibold tracking-wider">
              PLATFORM VIEW
            </span>

            {platformItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavigate(item.path)}
                  className={`text-left px-3.5 py-2.5 rounded-2xl transition cursor-pointer ${
                    isActive
                      ? "bg-primary text-neutral"
                      : "hover:bg-primary/5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="bg-neutral/60 p-3.5 rounded-2xl mt-6 shrink-0">
          <div className="flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
            <span className="text-xs text-primary font-semibold">
              Certified Studio
            </span>
          </div>
          <p className="mt-1.5 text-xs text-darkText leading-relaxed">
            Sustainable pottery &amp; stone kiln guild compliance renewed
          </p>
        </div>
      </aside>
    </>
  );
};

export default SideBar;