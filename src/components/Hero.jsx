const Hero = () => {
  return (
    <section
      id="home"
      className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center"
    >
      <div>
        <p className="text-purple-400 font-semibold mb-4">
          Frontend AI Image Generator Demo
        </p>

        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Turn Your Prompts Into Stunning Visual Previews
        </h1>

        <p className="text-slate-300 mt-6 text-lg">
          A modern simulated AI image generation platform built with React,
          Tailwind CSS, prompt history, favorites, and responsive gallery.
        </p>

        <div className="flex gap-4 mt-8">
          <a href="#generate" className="bg-purple-600 px-6 py-3 rounded-full">
            Start Generating
          </a>

          <a
            href="#gallery"
            className="border border-white/20 px-6 py-3 rounded-full"
          >
            Explore Gallery
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <img
          src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4"
          alt="AI preview"
          className="rounded-3xl h-72 w-full object-cover"
        />

        <img
          src="https://images.unsplash.com/photo-1519608487953-e999c86e7455"
          alt="AI preview"
          className="rounded-3xl h-52 w-full object-cover mt-12"
        />

        <div className="col-span-2 bg-white/10 border border-white/10 rounded-3xl p-5">
          <p className="text-sm text-slate-300">Prompt Example</p>
          <h3 className="text-lg font-semibold mt-1">
            Futuristic city, neon lighting, cinematic style
          </h3>
        </div>
      </div>
    </section>
  );
};

export default Hero;