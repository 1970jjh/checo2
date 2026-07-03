import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#152238] border-t border-white/10 px-4 md:px-16 py-8 flex flex-col md:flex-row justify-between items-center text-xs font-sans text-gray-400 mt-auto gap-4">
      <div className="flex items-center gap-4">
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Korea_Hydro_%26_Nuclear_Power_logo.svg/512px-Korea_Hydro_%26_Nuclear_Power_logo.svg.png" alt="KHNP Logo" className="h-6 w-auto brightness-0 invert opacity-50" />
        <span>© {new Date().getFullYear()} KHNP Czech Project. ALL RIGHTS RESERVED.</span>
      </div>
      <div className="hover:text-white transition-colors">CONTACT: CZECH-INFO@KHNP.CO.KR</div>
    </footer>
  );
}
