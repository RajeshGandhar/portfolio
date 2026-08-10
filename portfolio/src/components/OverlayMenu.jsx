import { AnimatePresence, motion } from "framer-motion";
import { IoClose } from "react-icons/io5";

export default function OverlayMenu({ open, onClose, links, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm md:hidden"
            aria-label="Close menu"
            onClick={onClose}
          />
          <motion.nav
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed right-0 top-0 z-[95] flex h-full w-[min(100%,20rem)] flex-col border-l border-white/10 bg-[#0f172a]/95 p-6 pt-14 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
              onClick={onClose}
              aria-label="Close"
            >
              <IoClose className="h-6 w-6" />
            </button>
            <ul className="flex flex-col gap-1">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="block rounded-lg px-3 py-3 text-lg font-medium text-white/90 hover:bg-white/10"
                    onClick={() => {
                      onNavigate?.();
                      onClose();
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  );
}
