import type { CartLine } from "./cart";
import type { Address, FulfillmentType, ShippingQuote } from "./shipping";
import type { CurrencyCode } from "./product";

export type OrderStatus =
  | "draft"
  | "pending_payment"
  | "paid"
  | "processing"
  | "fulfilled"
  | "cancelled"
  | "refunded";

export type PaymentStatus =
  | "unpaid"
  | "authorized"
  | "captured"
  | "failed"
  | "refunded";

export interface OrderCustomer {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}

export interface OrderDiscount {
  id: string;
  label: string;
  amount: number;
}

export interface OrderTaxLine {
  label: string;
  amount: number;
}

export interface OrderTotals {
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  currency: CurrencyCode;
}

export interface OrderDraft {
  id: string;
  customer: OrderCustomer;
  items: CartLine[];
  fulfillmentType: FulfillmentType;
  shippingAddress?: Address;
  pickupLocationId?: string;
  shippingQuote?: ShippingQuote;
  discounts?: OrderDiscount[];
  taxLines?: OrderTaxLine[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  customer: OrderCustomer;
  items: CartLine[];
  fulfillmentType: FulfillmentType;
  shippingAddress?: Address;
  pickupLocationId?: string;
  shippingQuote?: ShippingQuote;
  discounts?: OrderDiscount[];
  taxLines?: OrderTaxLine[];
  totals: OrderTotals;
  placedAt: string;
  fulfilledAt?: string;
  cancelledAt?: string;
}
