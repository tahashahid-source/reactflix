
import { FaGithub, FaEnvelope, FaWhatsapp ,FaLinkedin} from "react-icons/fa";
import { SiBuymeacoffee } from "react-icons/si";
import myimage from "../assets/myimage.png";

const Footer = () => {
  return (
    <footer className="bg-zinc-950">
      <div className="w-full max-w-screen-xl p-5 mx-auto md:py-8">
        <div className="sm:flex sm:items-center sm:justify-between">
          <a
            href=""
            className="flex items-center mb-4 space-x-3 sm:mb-0 rtl:space-x-reverse"
          >
            <img src={myimage} className="h-8" alt="Rflix Logo" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              TAHA
            </span>
          </a>

          <div className="flex space-x-5">
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform text-zinc-400 hover:text-white hover:scale-110"
            >
              <SiBuymeacoffee size={20} />
            </a>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform text-zinc-400 hover:text-white hover:scale-110"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="mailto:kashyapranjan9977@gmail.com"
              className="transition-transform transform text-zinc-400 hover:text-white hover:scale-110"
            >
              <FaEnvelope size={20} />
            </a>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform text-zinc-400 hover:text-white hover:scale-110"
            >
              <FaWhatsapp size={20} />
            </a>
            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform transform text-zinc-400 hover:text-white hover:scale-110"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
        <hr className="my-6 border-zinc-200 sm:mx-auto dark:border-zinc-700 lg:my-8" />
        <span className="block text-sm text-zinc-500 sm:text-center dark:text-zinc-400">
          © {new Date().getFullYear()}{" "}
          <a href="https://flowbite.com/" className="hover:underline">
            TAHA
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
