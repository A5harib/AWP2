import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="w-full px-6 py-4 flex items-center justify-between border-b border-blue-100 dark:border-gray-800 bg-gradient-to-r from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 shadow-md dark:shadow-blue-900/10 sticky top-0 z-50 backdrop-blur-md transition-all duration-300">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300 text-transparent bg-clip-text">
        DarkMuse
      </h1>

      <nav className="hidden md:flex items-center gap-8 font-medium">
        <a
          href="#gallery"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Gallery
        </a>
        <a
          href="#about"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          About
        </a>
        <a
          href="#contact"
          className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Contact
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <ThemeToggle />
      </div>
    </header>
  );
}
