// import { BadgeCheck } from "lucide-react";
// import { Navigate } from "react-router-dom";

// const workspaceItems = [
//   "Overview & Stats",
//   "Products & Inventory",
//   "Add Handcrafted Creation",
//   "Orders & Dispatches",
//   "Atelier Profile",
//   "Payouts & Studio Earnings",
// ];

// const platformItems = [
//   "Platform Governance",
//   "Little Wonders Store Front",
// ];

// const SideBar = ({activeBar, onSelectTab}: any) => {
//   const handleStudioBadgeClick = () => {
//     console.log("Certified Studio clicked");
//   };

//   return (
//     <aside className="flex flex-col fixed top-0 left-0 gap-6 w-64 min-h-screen bg-greish text-neutral p-6">
//       <div>
//         <h6 className="text-darkText/60 text-xs mt-12 font-semibold">
//           ARTISAN WORKSPACE
//         </h6>
//       </div>

//       <nav className="text-darkText text-sm font-body font-semibold flex flex-col gap-2 justify-start">
//         {workspaceItems.map((item) => (
//           <a
//             key={item}
//             href="#"
//             onClick={(e) => {
//               e.preventDefault();
//              if (onSelectTab) {
//              onSelectTab?.(item);
//             }
//             }}
//             className={
//               item === "Add Handcrafted Creation"
//                 ? "p-3 rounded-2xl bg-primary text-neutral"
//                 : "p-3 hover:bg-primary/5 rounded-2xl transition"
//             }
//           >
//             {item}
//           </a>
//         ))}

//         <h4 className="text-darkText/60 text-xs mt-3 font-semibold">
//           PLATFORM VIEW
//         </h4>

//         {platformItems.map((item) => (
//           <a
//             key={item}
//             href="#"
//             onClick={(e) => {
//               e.preventDefault();
//               onSelectTab?.(item);
//             }}
//             className="p-3 hover:bg-primary/5 rounded-2xl transition"
//           >
//             {item}
//           </a>
//         ))}
//       </nav>

//       <div
//         onClick={handleStudioBadgeClick}
//         className="bg-neutral/50 p-2 rounded-3xl cursor-pointer"
//       >
//         <div className="flex gap-2">
//           <BadgeCheck className="w-4 h-4 text-primary font-semibold" />
//           <span className="text-xs text-primary font-semibold">
//             Certified Studio
//           </span>
//         </div>
//         <div className="mt-2 text-xs text-darkText">
//           Sustainable pottery & stone kiln guild compliance renewed
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default SideBar;
import { useNavigate, useLocation } from "react-router-dom";
import { BadgeCheck } from "lucide-react";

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

const SideBar = () => {
  const navigate = useNavigate();
  const location = useLocation(); 

  return (
    <aside className="flex flex-col fixed top-0 left-0 gap-6 w-64 min-h-screen bg-greish text-darkText p-6">
      <div>
        <h6 className="text-darkText/60 text-xs mt-12 font-semibold">
          ARTISAN WORKSPACE
        </h6>
      </div>

      <nav className="text-darkText text-sm font-body font-semibold flex flex-col gap-2 justify-start">
        {workspaceItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.path)}
              className={
                isActive
                  ? "text-left p-3 rounded-2xl bg-primary text-neutral cursor-pointer"
                  : "text-left p-3 hover:bg-primary/5 rounded-2xl transition cursor-pointer"
              }
            >
              {item.label}
            </button>
          );
        })}

        <h4 className="text-darkText/60 text-xs mt-3 font-semibold">
          PLATFORM VIEW
        </h4>

        {platformItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.path)}
              className={
                isActive
                  ? "text-left p-3 rounded-2xl bg-primary text-neutral cursor-pointer"
                  : "text-left p-3 hover:bg-primary/5 rounded-2xl transition cursor-pointer"
              }
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      <div
        className="bg-neutral/50 p-2 rounded-3xl cursor-pointer"
      >
        <div className="flex gap-2">
          <BadgeCheck className="w-4 h-4 text-primary font-semibold" />
          <span className="text-xs text-primary font-semibold">
            Certified Studio
          </span>
        </div>
        <div className="mt-2 text-xs text-darkText">
          Sustainable pottery & stone kiln guild compliance renewed
        </div>
      </div>
    </aside>
  );
};

export default SideBar;