import { email, z } from "zod";

export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  sizes: string[];
  colors: string[];
  colorsVN: string[];
  images: Record<string, string>;
};

export type ProductsType = ProductType[];

export type CartItemType = ProductType & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
  selectedColorVN: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1, "Tên người dùng không hợp lệ!"),
  email: z.email().min(1, "Email không hợp lệ!"),
  phone: z
    .string()
    .min(10, "Số điện thoại phải có ít nhất 10 chữ số!")
    .regex(/^\d+$/, "Số điện thoại chỉ được chứa chữ số!"),
  address: z.string().min(1, "Địa chỉ không hợp lệ!"),
  city: z.string().min(1, "Tỉnh/Thành phố không hợp lệ!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
  cardHolder: z.string().min(1, "Tên chủ thẻ không hợp lệ!"),
  cardNumber: z
    .string()
    .min(16, "Số thẻ không hợp lệ!")
    .max(16, "Số thẻ không hợp lệ!"),
  expirationDate: z
    .string()
    .regex(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, "Ngày hết hạn không hợp lệ!"),
  cvv: z.string().min(3, "Mã CVV không hợp lệ!").max(3, "Mã CVV không hợp lệ!"),
});

export type PaymentFormInputs = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemsType;
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
