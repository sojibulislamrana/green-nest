import { Leaf } from "lucide-react";
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0E542C] text-white">
      {/* top row */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* LEFT: brand */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
            <Leaf />
          </div>
          <span className="font-semibold text-lg tracking-tight">
            Green Nest
          </span>
        </div>

        {/* CENTER: quick links */}
        <div className="flex gap-4 text-sm text-white/85">
          <a href="/about" className="hover:text-white">
            About
          </a>
          <a href="/contact" className="hover:text-white">
            Contact
          </a>
          <a href="/privacy" className="hover:text-white">
            Privacy Policy
          </a>
        </div>

        {/* RIGHT: socials */}
        <div className="flex gap-3">
          <a
            href="https://x.com/_sir4n4"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/15 transition"
            aria-label="Twitter/X"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="fill-current"
            >
              <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
            </svg>
          </a>
          <a
            href="https://www.youtube.com/@sojibulislamrana"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/15 transition"
            aria-label="YouTube"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="fill-current"
            >
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
            </svg>
          </a>
          <a
            href="https://www.facebook.com/sir4n4/"
            target="_blank"
            rel="noreferrer"
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/15 transition"
            aria-label="Facebook"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="fill-current"
            >
              <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
            </svg>
          </a>
        </div>
      </div>

      <div className="text-center text-[10px] text-white/60 py-1">
        © {year} Green Nest
      </div>
    </footer>
  );
}
