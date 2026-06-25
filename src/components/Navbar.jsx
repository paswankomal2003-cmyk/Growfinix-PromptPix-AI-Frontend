import { Sparkles } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Sparkles className="text-purple-400" />
          <h1 className="text-2xl font-bold">PromptPix AI</h1>
        </div>

        <div className="hidden md:flex gap-8 text-slate-300">
          <a href="#home">Home</a>
          <a href="#generate">Generate</a>
          <a href="#gallery">Gallery</a>
          <a href="#history">History</a>
        </div>

        <a
          href="#generate"
          className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-full font-medium"
        >
          Create Image
        </a>
      </div>
    </nav>
  );
};

export default Navbar;