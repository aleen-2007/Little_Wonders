import { useState, useEffect } from "react";
import { CheckCheck, Circle, Clock, Flame } from "lucide-react";
const RecentOrders = () => {
const [orders, setOrders] = useState<any[]>([]);
const [isLoading, setIsLoading] = useState<boolean>(false);
const[active,setActive]=useState<string>("All");
  useEffect(() => {
    setIsLoading(true);
    const fetchOrders = async () => {
      const response = await fetch(
        "https://6b1d271a7373e3cd83ecf73e.mockapi.io/orders",
      );
      const data = await response.json();
      setOrders(data);
      setIsLoading(false);
    };
    fetchOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="p-8 flex items-center justify-center">
        <p className="text-2xl font-bold">Loading...</p>
      </div>
    );
  }

  const filteredOrders = active === "All"? orders
      : orders.filter((order) => order.status === active);

  const statusIcons=(status:string)=>{
    return(
        status==="Packaging Needed"? <Circle className="self-center fill-current text-primary font-bold w-2 h-2 mr-1 shrink-0 animate-pulse"/>:
        status=== "Kiln Curing"?<Flame className="h-4 w-4 self-center mr-1"/> :status==="Dispatched (In Transit)"? <Clock className="h-4 w-4 self-center mr-1"/>
        : <CheckCheck className="h-4 w-4 self-center mr-1"/>
    )
  }


  return <div className="bg-white/70 p-5 m-4 rounded-xl flex flex-col">
    <div className="flex justify-between mt-5">

        <div className="flex flex-col">
            <span className="text-xs font-semibold text-darkText/70">Dispatch Operations</span>
            <span className="font-header text-2xl font-medium">Recent Patron Orders & Studio Queue</span>
        </div>

        <div className="bg-primary/15 flex rounded-full items-center px-1 h-8 text-xs gap-2 font-semibold">
        <button type="button" onClick={()=>setActive("All")} className={`cursor-pointer rounded-full p-1 transition-all duration-150 ${
            active === "All"
            ? "bg-amber-900 text-neutral"
            : "text-darkText/70 hover:bg-black/5"
            }`}
            >
            All
            </button>
        {orders.map((order)=>{
        return(
            <div key={order.id} className="flex">
                <button type="button" onClick={()=>setActive(order.status)} className={`cursor-pointer rounded-full p-1 transition-all duration-150 ${
            active === order.status
            ? "bg-amber-900 text-neutral"
            : "text-darkText/70 hover:bg-black/5"
            }`}>
                {order.status}
            </button>
            </div>
        )
    })}
    </div>

    </div>

    <div className="overflow-x-auto w-full mt-6 rounded-xl">
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="text-xs uppercase font-semibold text-darkText/70 border-t border-b border-black/10">
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Order ID</th>
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Patron & Destination</th>
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Handcrafted Piece</th>
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Ordered</th>
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Dispatch State</th>
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Amount</th>
                    <th className="py-3 px-4 whitespace-nowrap align-middle">Action</th>
                </tr>
            </thead>

            <tbody>
        {filteredOrders.map((order)=>{
            return(
                <tr key={order.id} className="hover:bg-black/2 text-xs border-b border-black/10">
                    <td className="py-3 px-4">
                        <span>{order.orderId}</span>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap align-middle">
                         <div className="flex flex-col">
                        <span className="font-semibold">{order.patronName}</span>
                        <div className="flex text-darkText/70">
                        <span>{order.destination}</span>
                        <span>{order.shippingNote}</span>
                        </div>
                    </div>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap align-middle">
                        <div className="flex">
                            <img src={order.pieceImage} alt={order.pieceTitle} className="h-9 w-9 shrink-0 object-cover rounded-md"/>
                            <div className="flex flex-col ml-1">
                                <span className="font-semibold">{order.pieceTitle}</span>
                                <span>{order.pieceSubtitle}</span>
                            </div>
                        </div>
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap align-middle">
                        {order.orderedAt}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap align-middle">
                        <div className="flex bg-primary/40 justify-center p-1 rounded-3xl">
                        {statusIcons(order.status)}
                        {order.status}
                        </div>
                    </td>

                    <td className="py-3 px-4 font-semibold whitespace-nowrap align-middle">
                        {order.amount}
                    </td>

                    <td className="py-3 px-4 whitespace-nowrap align-middle">
                        <button type="button" className="cursor-pointer bg-primary/40 p-1 rounded-3xl">
                            {order.actionLabel}
                        </button>
                    </td>
                </tr>
            )
        })}
        </tbody>
        </table>
    </div>
  </div>;
};

export default RecentOrders;

