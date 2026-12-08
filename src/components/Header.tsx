import { Bell, Plus } from "lucide-react";
const Header = () => {

    return (
        <header className= "bg-neutral flex items-center z-10 justify-between py-4 px-6 font-bold fixed top-0 w-full ">

            {/* div for the elements on the top-left on the header */}
            <div className = "items-center flex gap-5 ">
                <h2 className = "font-header text-primary text-2xl px-8">Little Wonders</h2>
                <span className = "text-xs font-body font-medium text-darkText">Artisan Studio Portal</span>
            </div>

            {/* div for the elements on the top-right on the header */}
            <div className = "flex items-center gap-5">
            <span className = "text-xs font-body font-medium text-darkText">Oakhaven Ceramics • Studio Active</span>
            <button type="button" aria-label="Notifications">
                <Bell className="w-5 h-5 text-primary cursor-pointer" />
            </button>
            <button className = "flex self-center items-center gap-1 bg-primary text-neutral rounded-3xl text-xs px-3 py-1 font-medium transition duration-150 hover:bg-primary/70">
            <Plus className = "w-3 h-3" />
            <span className = "font-body">New Creation</span>
            </button>

            <div>
                <button className = "flex gap-2 rounded-2xl justify-between text-xs border-2 border-gray-300 px-3 py-0.5 transition duration-150 hover:border-primary">
                    <img src = "images/cat.JPG" className = "size-6 rounded-full "/>
                    <span className = "flex font-body text-primary self-center">Master Potter</span>
                </button>
                </div>
            </div>
        </header>
    );
}

export default Header;