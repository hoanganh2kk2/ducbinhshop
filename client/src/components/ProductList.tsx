import { ProductsType } from "@/types";
import Categories from "./Categories";
import ProductCart from "./ProductCart";
import Link from "next/link";
import Filter from "./Filter";

// TEMPORARY
const products: ProductsType = [
  {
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
  },
  {
    id: 2,
    name: "Áo khoác Puma Ultra Warm Zip",
    shortDescription:
      "Áo khoác giữ nhiệt cao cấp với thiết kế khóa kéo tiện lợi.",
    description:
      "Puma Ultra Warm Zip mang lại sự ấm áp và phong cách. Lớp vải mềm mịn, chống gió, thích hợp cho các hoạt động ngoài trời hoặc di chuyển trong thời tiết lạnh.",
    price: 1499000,
    sizes: ["S", "M", "L", "XL"],
    colors: ["gray", "green"],
    colorsVN: ["Xám", "Xanh lá"],
    images: { gray: "/products/2g.png", green: "/products/2gr.png" },
  },
  {
    id: 3,
    name: "Áo hoodie Nike Air Essentials",
    shortDescription:
      "Áo hoodie thoải mái, phù hợp cho phong cách năng động thường ngày.",
    description:
      "Nike Air Essentials Pullover được thiết kế với chất liệu nỉ cao cấp, tạo cảm giác mềm mại và ấm áp. Kiểu dáng trẻ trung, dễ phối đồ cho cả nam và nữ.",
    price: 1749000,
    sizes: ["S", "M", "L"],
    colors: ["green", "blue", "black"],
    colorsVN: ["Xanh lá", "Xanh dương", "Đen"],
    images: {
      green: "/products/3gr.png",
      blue: "/products/3b.png",
      black: "/products/3bl.png",
    },
  },
  {
    id: 4,
    name: "Áo thun Nike Dri Flex",
    shortDescription:
      "Áo thun thể thao co giãn, thấm hút mồ hôi cực tốt khi vận động.",
    description:
      "Nike Dri Flex T-Shirt được ứng dụng công nghệ Dri-FIT giúp hút ẩm và làm khô nhanh. Thiết kế đơn giản nhưng tinh tế, phù hợp cho luyện tập hoặc mặc thường ngày.",
    price: 749000,
    sizes: ["S", "M", "L"],
    colors: ["white", "pink"],
    colorsVN: ["Trắng", "Hồng"],
    images: { white: "/products/4w.png", pink: "/products/4p.png" },
  },
  {
    id: 5,
    name: "Áo khoác Under Armour StormFleece",
    shortDescription:
      "Áo khoác chống gió, giữ nhiệt tốt, phù hợp cho mọi điều kiện thời tiết.",
    description:
      "Under Armour StormFleece có khả năng chống nước nhẹ và giữ nhiệt hiệu quả. Lớp vải mềm mịn, thoáng khí giúp bạn luôn thoải mái trong suốt ngày dài.",
    price: 1249000,
    sizes: ["S", "M", "L"],
    colors: ["red", "orange", "black"],
    colorsVN: ["Đỏ", "Cam", "Đen"],
    images: {
      red: "/products/5r.png",
      orange: "/products/5o.png",
      black: "/products/5bl.png",
    },
  },
  {
    id: 6,
    name: "Giày Nike Air Max 270",
    shortDescription:
      "Giày thể thao êm ái, thiết kế trẻ trung, phù hợp cho cả đi chơi và tập luyện.",
    description:
      "Nike Air Max 270 nổi bật với đệm Air lớn ở gót giày giúp mang lại cảm giác êm ái tuyệt đối. Thiết kế hiện đại, dễ phối trang phục, phù hợp cho nhiều phong cách.",
    price: 1499000,
    sizes: ["40", "42", "43", "44"],
    colors: ["gray", "white"],
    colorsVN: ["Xám", "Trắng"],
    images: { gray: "/products/6g.png", white: "/products/6w.png" },
  },
  {
    id: 7,
    name: "Giày Nike Ultraboost Pulse",
    shortDescription:
      "Giày chạy bộ cao cấp với độ đàn hồi và thoáng khí tối ưu.",
    description:
      "Nike Ultraboost Pulse được thiết kế cho hiệu suất và sự thoải mái. Đế Boost siêu nhẹ, mang lại độ đàn hồi cao và giảm chấn tốt trong mỗi bước chạy.",
    price: 1749900,
    sizes: ["40", "42", "43"],
    colors: ["gray", "pink"],
    colorsVN: ["Xám", "Hồng"],
    images: { gray: "/products/7g.png", pink: "/products/7p.png" },
  },
  {
    id: 8,
    name: "Quần jeans Levi’s Classic Denim",
    shortDescription:
      "Quần jeans cổ điển, bền đẹp, dễ phối với nhiều loại trang phục.",
    description:
      "Levi’s Classic Denim là biểu tượng của phong cách đơn giản nhưng sang trọng. Chất liệu denim cao cấp, bền màu, form dáng vừa vặn, thích hợp cho cả đi chơi và đi làm.",
    price: 1499000,
    sizes: ["S", "M", "L"],
    colors: ["blue", "green"],
    colorsVN: ["Xanh dương", "Xanh lá"],
    images: { blue: "/products/8b.png", green: "/products/8gr.png" },
  },
];

const ProductList = ({
  category,
  params,
}: {
  category: string;
  params: "homepage" | "products";
}) => {
  return (
    <div className="w-full">
      <Categories />
      {params === "products" && <Filter />}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-12">
        {products.map((product) => (
          <ProductCart key={product.id} product={product} />
        ))}
      </div>
      <Link
        href={category ? `/product/?category=${category}` : "/products"}
        className="flex justify-end mt-4 underline text-sm text-gray-500"
      >
        Xem tất cả sản phẩm
      </Link>
    </div>
  );
};

export default ProductList;
