import { useEffect, useRef } from "react";
import { X, Mail, Linkedin, Github, ExternalLink } from "lucide-react";

const DEVELOPER = {
  name: "Tarun Kumar",
  portfolio: "https://tarunkumar-sys.vercel.app/",
  email: "tarunkumarsingh295@gmail.com",
  linkedin: "https://www.linkedin.com/in/tarun-kumar-295-scary-crimson",
  github: "https://github.com/tarunkumar-sys",
};

export default function DeveloperPopup() {
  const dialogRef = useRef(null);

  const lockScroll = () => {
    document.body.style.overflow = "hidden";
  };

  const unlockScroll = () => {
    document.body.style.overflow = "";
  };

  useEffect(() => {
    return () => unlockScroll();
  }, []);

  const openModal = () => {
    lockScroll();
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    unlockScroll();
  };

  const handleBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeModal();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="hover:text-gray-300 transition-colors cursor-pointer"
      >
        Developer
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="dev-modal-title"
        onClick={handleBackdropClick}
        onClose={unlockScroll}
        className="dev-modal overscroll-contain m-auto w-[min(380px,92vw)] rounded-2xl border border-zinc-800 bg-[#0c0c0c] p-7 text-left text-sm text-white shadow-2xl"
      >
        <div className="flex items-center justify-between text-zinc-400">
          <span>
            Built by <strong className="font-medium text-white">{DEVELOPER.name}</strong>
          </span>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close developer dialog"
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <h2
          id="dev-modal-title"
          className="mt-6 text-3xl font-semibold leading-tight text-white"
        >
          Want a website like this?
        </h2>

        <svg
          viewBox="0 0 360 24"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="my-3 block h-6 w-full"
        >
          <path
            pathLength="1"
            d="M2 16 H220 L236 6 H358"
            fill="none"
            stroke="#fc441b"
            strokeWidth="3"
            className="dev-draw-path"
          />
        </svg>

        <div className="mt-4 space-y-2.5">
          <a
            href={`mailto:${DEVELOPER.email}?subject=Website%20Enquiry`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#fc441b] px-4 py-3 font-semibold text-white hover:bg-orange-600 transition-colors"
          >
            <Mail className="w-4 h-4" />
            Email me
          </a>

          <a
            href={DEVELOPER.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-2.5 text-zinc-200 hover:border-zinc-700 hover:text-white transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Portfolio
          </a>

          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={DEVELOPER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-800 px-3 py-2.5 text-zinc-200 hover:border-zinc-700 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              LinkedIn
            </a>
            <a
              href={DEVELOPER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-zinc-800 px-3 py-2.5 text-zinc-200 hover:border-zinc-700 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
