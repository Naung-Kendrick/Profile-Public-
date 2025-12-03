import { FaCartPlus } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import type { AppState } from "../store";
import { setFilterList } from "../store/menuSlice";
import { useEffect, useState } from "react";

function Header() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();
    const { menuList } = useSelector((state: AppState) => state.menu)
    const { cartList } = useSelector((state: AppState) => state.cart)
    const cartQty = cartList.reduce((total, cart) => total + cart.quantity, 0)

    const [searchText, setSearchText] = useState("");

    useEffect(() => {
        const query = searchText.toLowerCase();
        const searchList = menuList.filter(i => i.title.toLowerCase().includes(query));
        dispatch(setFilterList(searchList));
    }, [searchText])

    const filterByCategory = (category: string) => {
        const newList = menuList.filter(i => i.category === category)
        dispatch(setFilterList(newList));
        if (location.pathname !== "/") navigate("/")
    }

  return (
    <div className="w-full bg-yellow-500 p-2 sm:px-10 py-3 flex flex-col gap-3 rounded-b-xl md:flex-row md:justify-between md:items-center">
        <div className="w-full md:w-fit flex items-center justify-between gap-2">
            <h1 className="text-lg md:text-2xl font-bold tracking-wider leading-8">
                Noodle Bar
            </h1>

            <input 
                type="text" 
                placeholder="Search..."
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                className="bg-white rounded-lg py-2 px-4 w-48 md:w-52 focus:outline-none"
            />
        </div>

        <div className="w-full md:w-fit flex items-center justify-between gap-2">
            <button 
                className="category-btn"
                onClick={() => {
                    dispatch(setFilterList(menuList))
                    if (location.pathname !== "/") navigate("/");
                }}
            >
                All
            </button>

            <button 
                className="category-btn"
                onClick={() => filterByCategory("Myanmar")}
            >
                Myanmar
            </button>

            <button 
                className="category-btn"
                onClick={() => filterByCategory("Chinese")}
            >
                Chinese
            </button>

            <button 
                className="category-btn"
                onClick={() => filterByCategory("Japanese")}
            >
                Japanese
            </button>

            <button
                onClick={() => navigate("/checkout")}
                className="bg-white size-10 font-bold rounded-full flex items-center justify-center relative cursor-pointer"
            >
                <FaCartPlus size={25} />
                <p className="bg-red-600 text-white absolute -top-2 -right-2 size-6 rounded-full text-sm flex items-center justify-center">
                    {cartQty}
                </p>
            </button>
        </div>
    </div>
  )
}

export default Header