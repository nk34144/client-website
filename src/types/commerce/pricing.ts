import type { CurrencyCode } from "./product";

export type PricingAdjustmentType =
  | "discount"
  | "coupon"
  | "promotion"
  | "shipping"
  | "tax";

export type PricingRuleScope = "cart" | "shipping" | "product" | "variant";

export type DiscountValueType = "fixed" | "percentage";

export interface Money {
  amount: number;
  currency: CurrencyCode;
}

export interface PricingRuleCondition {
  minSubtotal?: number;
  minQuantity?: number;
  productIds?: string[];
  variantIds?: string[];
  customerGroupIds?: string[];
  startsAt?: string;
  endsAt?: string;
}

export interface PricingRuleAction {
  type: PricingAdjustmentType;
  value: Money;
}

export interface PricingRule {
  id: string;
  name: string;
  scope: PricingRuleScope;
  condition?: PricingRuleCondition;
  action: PricingRuleAction;
  stackable?: boolean;
  priority?: number;
  isActive: boolean;
}

export interface CouponCode {
  code: string;
  discountType: DiscountValueType;
  amount: number;
  startsAt?: string;
  endsAt?: string;
  usageLimit?: number;
  perCustomerLimit?: number;
  isActive: boolean;
}

export interface Promotion {
  id: string;
  name: string;
  description?: string;
  ruleIds: string[];
  isAutomatic: boolean;
  startsAt?: string;
  endsAt?: string;
  isActive: boolean;
}

export interface PriceBreakdownLine {
  label: string;
  amount: Money;
  type: PricingAdjustmentType;
  sourceId?: string;
}

export interface PricingSummary {
  subtotal: Money;
  adjustments: PriceBreakdownLine[];
  shipping: Money;
  tax: Money;
  total: Money;
}
