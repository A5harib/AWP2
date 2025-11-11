import { Instagram, Twitter, Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="w-full border-t border-blue-100 dark:border-gray-800 bg-gradient-to-r from-blue-50 to-white dark:from-gray-900 dark:to-gray-800 py-10 px-6 transition-all duration-300">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-blue-300 text-transparent bg-clip-text mb-2">
            DarkMuse
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm">
            Created by A5harib
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-5 text-gray-700 dark:text-gray-300">
          <a
            href="https://github.com/a5harib"
            target="_blank"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            aria-label="Github"
          >
            <Github size={20} />
          </a>
          <a
            href="mailto:asharibhashmi7@gmail.com"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 dark:text-gray-400 text-sm border-t border-blue-100/50 dark:border-gray-800 pt-4">
        © {new Date().getFullYear()} DarkMuse. All rights reserved.
      </div>
    </footer>
  );
}
