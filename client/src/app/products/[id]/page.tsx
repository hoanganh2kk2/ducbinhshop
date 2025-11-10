import ProductInteraction from "@/components/ProductInteraction";
import { ProductType } from "@/types";
import Image from "next/image";

// TEMPORARY
const product: ProductType = {
  id: 1,
  name: "Áo thun Adidas CoreFit",
  shortDescription:
    "Áo thun thể thao thoáng mát, chất liệu co giãn tốt phù hợp cho mọi hoạt động.",
  description:
    "Áo thun Adidas CoreFit được làm từ chất liệu cotton cao cấp, mang lại cảm giác thoải mái và thoáng khí. Thiết kế đơn giản nhưng năng động, phù hợp cho cả luyện tập và mặc hàng ngày.",
  price: 999000,
  sizes: ["S", "M", "L", "XL", "XXL"],
  colors: ["gray", "purple", "green"],
  colorsVN: ["Xám", "Tím", "Xanh lá"],
  images: {
    gray: "/products/1g.png",
    purple: "/products/1p.png",
    green: "/products/1gr.png",
  },
};

export const generateMatedata = async ({params}:{params:{id:string}}) => {
    // TODO: get the product from db
    // TEMPORARY
    return{
        title: product.name,
        describe: product.description
    }
}

const ProductPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ color: string; size: string }>;
}) => {
  const { size, color } = await searchParams;
  const selectedSize = size || (product.sizes[0] as string);
  const selectedColor = color || (product.colors[0] as string);
  return (
    <div className="flex flex-col gap-4 lg:flex-row md:gap-12 mt-12">
      {/* IMAGE */}
      <div className="w-full lg:w-5/12 relative aspect-[2/3]">
        <Image
          src={product.images[selectedColor]}
          alt={product.name}
          fill
          className="object-contain rounded-md"
        />
      </div>
      {/* DETAILS */}
      <div className="w-full lg:w-7/12 flex flex-col gap-4">
        <h1 className="text-2xl font-medium">{product.name}</h1>
        <p className="text-gray-500">{product.description}</p>
        <h2 className="text-2xl font-semibold">
          {product.price.toLocaleString("vi-VN")} ₫
        </h2>
        <ProductInteraction
          product={product}
          selectedSize={selectedSize}
          selectedColor={selectedColor}
        />
        {/* CARD INFO */}
        <div className="flex items-center gap-2 mt-4">
          <Image
            src="/klarna.png"
            alt="klarna"
            width={50}
            height={25}
            className="rounded-md"
          />
          <Image
            src="/cards.png"
            alt="cards"
            width={50}
            height={25}
            className="rounded-md"
          />
          <Image
            src="/stripe.png"
            alt="stripe"
            width={50}
            height={25}
            className="rounded-md"
          />
        </div>
        <p className="text-gray-500 text-xs">
          Bằng cách nhấn <strong>Thanh toán ngay</strong>, bạn đồng ý với{" "}
          <span className="underline hover:text-black">
            Điều khoản & Điều kiện
          </span>{" "}
          cũng như{" "}
          <span className="underline hover:text-black">Chính sách bảo mật</span>
          của chúng tôi. Bạn cho phép chúng tôi trừ tiền từ phương thức thanh
          toán đã chọn cho tổng số tiền hiển thị. Tất cả giao dịch đều tuân theo{" "}
          <span className="underline hover:text-black">
            Chính sách đổi trả & Hoàn tiền
          </span>
          của chúng tôi.
        </p>
      </div>
    </div>
  );
};

export default ProductPage;
