

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        
        {/* Logo / Name */}
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-xl font-bold text-white">📚 নাকিব সাহিত্য কেন্দ্র</h2>
          <p className="text-sm">✨ জ্ঞানের ঠিকানা ✨</p>
        </div>

        {/* Links */}
        <div className="flex space-x-6">
          <a href="#" className="hover:text-purple-400">হোম</a>
          <a href="#" className="hover:text-purple-400">বই</a>
          <a href="#" className="hover:text-purple-400">আমাদের সম্পর্কে</a>
          <a href="#" className="hover:text-purple-400">যোগাযোগ</a>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="mt-6 text-center text-sm border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} নাকিব সাহিত্য কেন্দ্র — সর্বস্বত্ব সংরক্ষিত
      </div>
    </footer>
  );
};

export default Footer;
