import { orderListService } from "#/services/order/order-list";

const { OrderListContainer } = orderListService.containers;

export function SearchScreen() {
  return <OrderListContainer value={[[1, 1]]} />;
}
