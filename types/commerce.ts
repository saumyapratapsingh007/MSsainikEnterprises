export interface Coupon {
  id: string;
  code: string;
  discountType: "percentage" | "fixed";
  value: number;
  isActive: boolean;
}

export interface APIResponse<TData> {
  data: TData;
  error?: {
    code: string;
    message: string;
  };
}
