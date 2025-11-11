export default function Hero() {
  return (
    <section id="about" className="w-full  text-center px-6 py-24 md:py-36 bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 transition-all duration-300   dark:border-gray-800 mx-4 ">
      <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300 text-transparent bg-clip-text mb-6">
        Art that Speaks in Shadows
      </h2>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
        Dive into a curated gallery of visual tales — where every piece holds a
        whisper of mystery and light. Explore your aesthetic in both dark and
        light modes.
      </p>
      <a
        href="#gallery"
        className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 font-semibold shadow-md active:scale-95 transition-all duration-200"
      >
        Explore Gallery
      </a>
    </section>
  );
}
