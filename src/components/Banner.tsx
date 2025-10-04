import { motion } from "framer-motion";

const BannerDarkMarquee = () => {
  return (
    <section className="absolute w-full h-[200px] overflow-hidden flex items-center">
      <motion.div
        className="whitespace-nowrap text-white text-2xl sm:text-3xl md:text-4xl font-bold px-4"
        animate={{ x: ["100%", "-100%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          duration: 10,
          ease: "linear",
        }}
      >
        📖 পাঠে গড়ি নিজেকে, বইয়ে খুঁজি বিশ্বকে। 📖 পাঠে গড়ি নিজেকে, বইয়ে খুঁজি বিশ্বকে।
      </motion.div>
    </section>
  );
};

export default BannerDarkMarquee;
