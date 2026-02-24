import { useState } from "react";
import type { OrderItemT } from "../types";

const useOrder = () => {
  const [order, setOrder] = useState<OrderItemT[]>([]);

  return {};
};

export default useOrder;
