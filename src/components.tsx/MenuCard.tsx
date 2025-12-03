import { BiPlus } from "react-icons/bi"
import type { TMenu } from "../store/menuSlice"
import { useDispatch } from "react-redux"
import { addToCart } from "../store/cartSlice";

function MenuCard({ menu }: { menu: TMenu}) {
    const dispatch = useDispatch();

  return (
    <div
        className="w-full bg-white shadow-lg rounded-lg cursor-pointer overflow-hidden"
    >
        <img 
            src={menu.image} 
            alt={menu.title} 
            className="h-40 md:h-52 w-full object-cover rounded-t-lg"
        />

        <div className="p-2 flex justify-between items-center">
            <div>
                <p className="text-lg font-medium">{menu.title}</p>
                <p className="font-medium text-yellow-500">Price - ${menu.price}</p>
            </div>

            <button
                className="p-1 rounded-full border border-gray-700 cursor-pointer active:bg-green-600"
                onClick={() => dispatch(addToCart(menu))}
            >
                <BiPlus size={25} />
            </button>
        </div>
    </div>
  )
}

export default MenuCard