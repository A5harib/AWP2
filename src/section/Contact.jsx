export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full  px-6 py-24 md:py-36 bg-gradient-to-b from-blue-100  dark:from-gray-900 dark:to-gray-800   dark:border-gray-800  transition-all duration-300"
    >
      <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300 text-transparent bg-clip-text mb-8 text-center">
        Contact Us
      </h2>
      <p className="text-gray-600 dark:text-gray-300 text-center mb-12 max-w-2xl mx-auto leading-relaxed">
        Have questions, suggestions, or just want to say hello? Drop us a
        message below and we’ll get back to you as soon as possible.
      </p>

      <form className="max-w-2xl mx-auto flex flex-col gap-6">
        <input
          type="text"
          placeholder="Your Name"
          className="px-4 py-3 rounded-xl border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="px-4 py-3 rounded-xl border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200"
        />
        <textarea
          placeholder="Your Message"
          rows={5}
          className="px-4 py-3 rounded-xl border border-blue-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 transition-all duration-200 resize-none"
        ></textarea>
        <button
          type="submit"
          className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-md active:scale-95 transition-all duration-200"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
