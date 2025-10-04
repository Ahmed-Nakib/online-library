import BannerDarkMarquee from "@/components/Banner";
import { NavLink } from "react-router";


const Header = () => {
  return (
    <div>
      <div className="w-full h-[200px] overflow-hidden relative">
        <img src="/banner.png" alt="" className="w-full h-full object-cover" />
        <div className="h-full w-full bg-[#242541]/80 absolute top-0 left-0"><BannerDarkMarquee /></div>
        
      </div>

      <div className="px-2.5 py-2 md:px-5 lg:px-10 xl:px-14 bg-[#6942E3]/30">
        <div className="flex items-center space-x-2">
          <span className="text-2xl md:text-3xl">📚</span>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-lg md:text-xl text-purple-600">
              নাকিব
            </span>
            <span className="text-sm md:text-base text-gray-700">
              সাহিত্য কেন্দ্র
            </span>
          </div>
        </div>
      </div>

      <nav className="px-2.5 md:px-5 lg:px-10 xl:px-14 bg-gray-200 border-b-4">
        <div className="flex flex-wrap items-center justify-center gap-3">
            <NavLink to={"/"} className="border-r-2 border-white px-2.5 py-5 hover:text-gray-600 cursor-pointer">ই-লাইব্রেরি</NavLink>
            <NavLink to={"favoritesPage"} className="border-r-2 border-white px-2.5 py-5 hover:text-gray-600 cursor-pointer">পছন্দের বই</NavLink>
            <NavLink to={"/"} className="border-r-2 border-white px-2.5 py-5 hover:text-gray-600 cursor-pointer">প্রথম পাতা</NavLink>
            <NavLink to={"/"} className="border-r-2 border-white px-2.5 py-5 hover:text-gray-600 cursor-pointer">লেখক</NavLink>
            <NavLink to={"/"} className="border-r-2 border-white px-2.5 py-5 hover:text-gray-600 cursor-pointer">প্রকাশনী</NavLink>
            <NavLink to={"/"} className="border-r-2 border-white px-2.5 py-5 hover:text-gray-600 cursor-pointer">ব্লগ</NavLink>
        </div>
      </nav>
    </div>
  );
};

export default Header;
