/**
 * Tạo mock orders nhanh để dùng trong table.
 * Sử dụng hàm này khi cần generate dữ liệu giả cho UI/testing.
 */

import { OrderItemResponse } from "@/types/orders/orders.response";
import { FinancialStatus, FulfillmentStatus } from "@/types/orders/orders.type";

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const pad = (n: number) => n.toString().padStart(2, "0");

const isoNowMinusDays = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
};

const randomFrom = <T>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const randomAmount = (min = 5, max = 500) =>
  (Math.round((Math.random() * (max - min) + min) * 100) / 100).toFixed(2);

const genId = (prefix = "") =>
  `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

export function generateMockOrders(count = 10): OrderItemResponse[] {
  const firstNames = ["Nguyen", "Tran", "Le", "Pham", "Hoang", "Bui", "Vu"];
  const lastNames = ["An", "Binh", "Cuong", "Duc", "Hoa", "Khanh", "Linh"];
  const cities = ["Hanoi", "Ho Chi Minh", "Da Nang", "Hai Phong", "Can Tho"];
  const productTitles = [
    "LEGO Super Set",
    "LEGO Creator",
    "LEGO Technic",
    "LEGO City",
    "LEGO Star Wars",
  ];
  const countryCodes = ["VN", "US", "CN", "JP", "KR"];
  const emails = ["customer@example.com", "buyer@test.com", "order@shop.io"];

  const orders: OrderItemResponse[] = [];

  for (let i = 0; i < count; i++) {
    const createdDaysAgo = randomInt(0, 30);
    const updatedDaysAgo = randomInt(0, createdDaysAgo);
    const itemsCount = randomInt(1, 4);

    const items = Array.from({ length: itemsCount }).map((_, idx) => ({
      id: genId("item_"),
      title: randomFrom(productTitles),
      quantity: randomInt(1, 5),
      image: {
        url: `https://picsum.photos/seed/${genId("img")}/200/200`,
      },
      variant: {
        id: genId("var_"),
        position: idx + 1,
        selectedOptions: [
          {
            name: "Color",
            value: randomFrom(["Red", "Blue", "Green", "Black"]),
          },
          { name: "Size", value: randomFrom(["S", "M", "L"]) },
        ],
      },
    }));

    const totalAmount = items
      .reduce((sum, it) => sum + Number(randomAmount(10, 150)) * it.quantity, 0)
      .toFixed(2);

    const orderNumber = `#${1000 + i + 1}`;

    const order: OrderItemResponse = {
      _id: genId("ord_"),
      externalId: `EXT-${pad(i + 1)}-${genId("").slice(0, 6)}`,
      __v: 0,
      createdAt: isoNowMinusDays(createdDaysAgo),
      deletedAt: Math.random() < 0.05 ? isoNowMinusDays(randomInt(0, 5)) : null,
      email: randomFrom(emails),
      financialStatus: randomFrom([
        FinancialStatus.PAID,
        FinancialStatus.PENDING,
        FinancialStatus.REFUNDED,
        FinancialStatus.PARTIALLY_REFUNDED,
      ]),
      fulfillmentStatus: randomFrom([
        FulfillmentStatus.FULFILLED,
        FulfillmentStatus.PARTIALLY_FULFILLED,
        FulfillmentStatus.PENDING_FULFILLMENT,
        FulfillmentStatus.UNFULFILLED,
        FulfillmentStatus.OPEN,
      ]),
      items,
      name: orderNumber,
      shippingAddress: {
        firstName: randomFrom(firstNames),
        lastName: randomFrom(lastNames),
        address1: `${randomInt(1, 999)} ${randomFrom(["Le Loi", "Tran Hung Dao", "Nguyen Trai", "Pham Ngu Lao"])}`,
        city: randomFrom(cities),
        countryCode: randomFrom(countryCodes),
        phone: `+84${randomInt(900000000, 999999999)}`,
      },
      totalPrice: {
        amount: totalAmount,
        currencyCode: "VND",
      },
      updatedAt: isoNowMinusDays(updatedDaysAgo),
    };

    orders.push(order);
  }

  return orders;
}

export const MOCK_ORDERS = generateMockOrders(12);
