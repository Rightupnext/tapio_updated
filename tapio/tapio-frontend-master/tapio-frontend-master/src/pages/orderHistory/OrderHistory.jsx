import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Header from "./Header";
import OrderCard from "./OrderCard";
import { fetchMyOrders } from "../../store/slices/order.slice";

export default function OrderHistory() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { myOrders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchMyOrders());
  }, [dispatch]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      <div className="lg:flex">
        <main className="flex-1 overflow-auto bg-gray-50">
          <div className="max-w-2xl mx-auto p-8">
            {loading && (
              <p className="text-center text-gray-400 text-sm">Loading orders...</p>
            )}
            {error && (
              <p className="text-center text-red-500 text-sm">{error}</p>
            )}
            {!loading && !error && myOrders?.length === 0 && (
              <p className="text-center text-gray-400 text-sm">No orders found.</p>
            )}
            <div className="space-y-3">
              {myOrders?.map((order, index) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  defaultExpanded={index === 0}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}