import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getSocket } from "../utils/socket";  // ✅ correct import
import { updateOrderFromSocket } from "../store/slices/order.slice";

export const useSocketEvents = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const socket = getSocket(); // ✅ get initialized socket

    if (!socket) return;

    socket.on("order:statusUpdated", (data) => {
      console.log("🔥 Socket Order Update:", data);

      dispatch(updateOrderFromSocket(data));
    });

    return () => {
      socket.off("order:statusUpdated");
    };
  }, [dispatch]);
};