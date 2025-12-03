import { useDispatch, useSelector } from "react-redux"
import type { AppState } from "../store"
import { setCartList } from "../store/cartSlice";
import { BiMinus, BiPlus } from "react-icons/bi";

function Checkout() {
  const { cartList } = useSelector((state: AppState) => state.cart);
  const dispatch = useDispatch();
  const totalPrice = cartList.reduce((total, cart) => total + (cart.price * cart.quantity), 0)

  return (
    <div className="w-full h-full">
      <div className="mb-2 w-fit mx-auto flex items-center gap-2">
        <h1 className="text-2xl font-bold">Checkout</h1>

        <button
          className="p-2 rounded-lg bg-white font-semibold cursor-pointer"
          onClick={() => dispatch(setCartList([]))}
        >
          Clear Cart
        </button>
      </div>

      {cartList.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="w-full lg:w-[70%] mx-auto">
          <div>
            {cartList.map(i => 
              <div key={i.id} className="flex justify-between items-center mb-2 border-b border-gray-700">
                <div className="flex items-center">
                  <img 
                    src={i.image} 
                    alt={i.title} 
                    className="size-20 object-cover mr-4 rounded-md"
                  />
                  <div>
                    <h1 className="text-lg font-semibold">{i.title}</h1>

                    <div className="flex items-center gap-2">
                      <button className="bg-gray-300 text-gray-800 p-1 rounded-md">
                        <BiMinus size={20} />
                      </button>
                      <p>{i.quantity}</p>
                      <button className="bg-gray-300 text-gray-800 p-1 rounded-md">
                        <BiPlus size={20} />
                      </button>
                    </div>

                    <h1 className="text-gray-600">Price: ${i.price}</h1>
                  </div>
                </div>

                <p className="text-lg font-semibold">
                  $ {i.price * i.quantity}
                </p>
              </div>
            )}
          </div>

          <div className="my-4 flex justify-end">
            <h1 className="text-2xl font-semibold">Total: $ {totalPrice}</h1>
          </div>

          <div className="flex justify-end">
            <button className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold">
              Proceed to Payment
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Checkout