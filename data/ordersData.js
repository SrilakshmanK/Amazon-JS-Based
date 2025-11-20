export let orders;

loadFromStorage();

function loadFromStorage() {
  orders = JSON.parse(localStorage.getItem('orders'));

  if (!orders) {
    // Default fake orders for testing
        orders = [
      {
        id: "test-preparing",
        orderTime: "2025-11-20T00:00:00Z",
        totalCostCents: 2000,
        products: [
          {
            productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            quantity: 1,
            estimatedDeliveryTime: "2025-12-20T00:00:00Z"
          }
        ]
      },

      {
        id: "test-shipped",
        orderTime: "2025-10-20T00:00:00Z",
        totalCostCents: 3000,
        products: [
          {
            productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
            quantity: 2,
            estimatedDeliveryTime: "2025-11-25T00:00:00Z"
          }
        ]
      },

      {
        id: "test-delivered",
        orderTime: "2025-10-01T00:00:00Z",
        totalCostCents: 1500,
        products: [
          {
            productId: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
            quantity: 1,
            estimatedDeliveryTime: "2025-10-05T00:00:00Z"
          }
        ]
      }
    ];

  }
}

export function addOrder(order) {
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}
