const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold">PromptPix AI</h2>
          <p className="text-slate-400 mt-2">
            Frontend simulated AI image generator project.
          </p>
        </div>

        <div className="flex gap-6 text-slate-300">
          <a href="#home">Home</a>
          <a href="#generate">Generate</a>
          <a href="#gallery">Gallery</a>
          <a href="#history">History</a>
        </div>
      </div>

      <p className="text-center text-slate-500 pb-6">
        © 2026 PromptPix AI. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;