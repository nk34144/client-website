import type { CurrencyCode } from "./product";

export type FulfillmentType = "shipping" | "pickup" | "local_delivery";
export type ShippingRateType = "flat" | "calculated" | "carrier" | "free";

export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone?: string;
}

export interface FulfillmentWindow {
  earliestDate?: string;
  latestDate?: string;
  notes?: string;
}

export interface ShippingRate {
  id: string;
  name: string;
  type: ShippingRateType;
  amount: number;
  currency: CurrencyCode;
  minimumSubtotal?: number;
  regions?: string[];
  isActive: boolean;
}

export interface PickupLocation {
  id: string;
  name: string;
  address: Address;
  instructions?: string;
  isActive: boolean;
}

export interface DeliveryOption {
  id: string;
  name: string;
  amount: number;
  currency: CurrencyCode;
  serviceArea: string[];
  isActive: boolean;
}

export interface ShippingQuote {
  rateId: string;
  fulfillmentType: FulfillmentType;
  amount: number;
  currency: CurrencyCode;
  estimatedDelivery?: FulfillmentWindow;
}
