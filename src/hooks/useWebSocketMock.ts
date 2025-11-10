import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateTokenPrice } from "@/store/tokenSlice";

interface MockToken {
  id: string;
  price: number;
  change: number;
}

export function useMockWebSocket() {
  const dispatch = useDispatch();

  useEffect(() => {
    const interval = setInterval(() => {
      // 🧠 Fake 10 random token updates
      const mockUpdates: MockToken[] = Array.from({ length: 10 }, (_, i) => ({
        id: `token-${i}`,
        price: +(Math.random() * 1000).toFixed(2),
        change: +(Math.random() * 10 - 5).toFixed(2), // -5 to +5%
      }));

      mockUpdates.forEach((token) =>
        dispatch(updateTokenPrice(token))
      );
    }, 3000); // updates every 3 seconds

    return () => clearInterval(interval);
  }, [dispatch]);
}
