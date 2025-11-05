import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";

const Navbar = () => {
  return (
    <nav className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      {/* LEFT */}
      <Link href="/" className="flex items-center gap-1.5">
        <Image
          src="/logo.webp"
          alt="Duc Binh Shop Logo"
          width={36}
          height={36}
          className="w-9 h-9 md:w-14 md:h-14 rounded-full object-cover"
        />
        <p className="hidden md:block text-md font-medium tracking-wider">
          Đức Bình Shop
        </p>
      </Link>
      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCartIcon />
        <Link href="/login">Đăng nhập</Link>
      </div>
    </nav>
  );
};

export default Navbar;
