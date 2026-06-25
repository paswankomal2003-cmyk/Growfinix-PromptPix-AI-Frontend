import { useState } from "react";
import { Download, Heart, WandSparkles } from "lucide-react";
import { demoImages } from "../data/demoImages";

const Generator = () => {
  const [form, setForm] = useState({
    subject: "",
    style: "Realistic",
    lighting: "Soft Light",
    texture: "Smooth",
    ratio: "1:1",
  });

  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateImage = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      const matchedImages = demoImages.filter(
        (item) => item.category === form.style
      );

      const selectedImage =
        matchedImages.length > 0
          ? matchedImages[Math.floor(Math.random() * matchedImages.length)]
          : demoImages[Math.floor(Math.random() * demoImages.length)];

      const newImage = {
        id: Date.now(),
        image: selectedImage.image,
        category: selectedImage.category,
        prompt: `${form.subject || selectedImage.prompt}, ${form.style}, ${form.lighting}, ${form.texture}, ${form.ratio}`,
        favorite: false,
      };

      setGeneratedImage(newImage);

      const oldImages =
        JSON.parse(localStorage.getItem("promptpixImages")) || [];

      localStorage.setItem(
        "promptpixImages",
        JSON.stringify([newImage, ...oldImages])
      );

      setLoading(false);
    }, 2000);
  };

  const saveFavorite = () => {
    if (!generatedImage) return;

    const updatedImage = {
      ...generatedImage,
      favorite: true,
    };

    setGeneratedImage(updatedImage);

    const oldImages =
      JSON.parse(localStorage.getItem("promptpixImages")) || [];

    const updatedImages = oldImages.map((item) =>
      item.id === updatedImage.id ? updatedImage : item
    );

    localStorage.setItem("promptpixImages", JSON.stringify(updatedImages));

    alert("Image saved to favorites!");
  };

  return (
    <section id="generate" className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid lg:grid-cols-2 gap-10 items-start">
        <div className="bg-white/10 border border-white/10 rounded-3xl p-8">
          <h2 className="text-3xl font-bold mb-2">Generate Image</h2>
          <p className="text-slate-400 mb-6">
            Enter your prompt and customize style, lighting, texture, and ratio.
          </p>

          <form onSubmit={generateImage} className="space-y-5">
            <textarea
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Example: Futuristic city at night with flying cars"
              className="w-full h-32 bg-slate-900 border border-white/10 rounded-2xl px-4 py-3 outline-none resize-none"
            />

            <div className="grid md:grid-cols-2 gap-4">
              <select
                name="style"
                value={form.style}
                onChange={handleChange}
                className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3"
              >
                <option>Realistic</option>
                <option>Anime</option>
                <option>3D</option>
                <option>Digital Art</option>
                <option>Cyberpunk</option>
                <option>Nature</option>
                <option>Fantasy</option>
                <option>Space</option>
                <option>Animals</option>
                <option>Food</option>
              </select>

              <select
                name="lighting"
                value={form.lighting}
                onChange={handleChange}
                className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3"
              >
                <option>Soft Light</option>
                <option>Neon</option>
                <option>Golden Hour</option>
                <option>Cinematic</option>
                <option>Studio Light</option>
                <option>Dark Moody</option>
              </select>

              <select
                name="texture"
                value={form.texture}
                onChange={handleChange}
                className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3"
              >
                <option>Smooth</option>
                <option>Metallic</option>
                <option>Glass</option>
                <option>Paper</option>
                <option>Wood</option>
                <option>Matte</option>
              </select>

              <select
                name="ratio"
                value={form.ratio}
                onChange={handleChange}
                className="bg-slate-900 border border-white/10 rounded-xl px-4 py-3"
              >
                <option>1:1</option>
                <option>16:9</option>
                <option>9:16</option>
              </select>
            </div>

            <button className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold flex justify-center items-center gap-2">
              <WandSparkles size={20} />
              Generate Preview
            </button>
          </form>
        </div>

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8 min-h-[500px] flex items-center justify-center">
          {loading ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-5 text-slate-300">
                Generating image preview...
              </p>
            </div>
          ) : generatedImage ? (
            <div className="w-full">
              <img
                src={generatedImage.image}
                alt="Generated preview"
                className="w-full h-96 object-cover rounded-2xl"
              />

              <p className="text-slate-300 text-sm mt-4">
                {generatedImage.prompt}
              </p>

              <div className="flex gap-4 mt-5">
                <a
                  href={generatedImage.image}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 bg-white text-slate-900 py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                >
                  <Download size={18} />
                  Download
                </a>

                <button
                  type="button"
                  onClick={saveFavorite}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 py-3 rounded-xl font-semibold flex justify-center items-center gap-2"
                >
                  <Heart size={18} />
                  Favorite
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center text-slate-400">
              <WandSparkles
                size={60}
                className="mx-auto text-purple-400 mb-4"
              />
              <p>Your generated image preview will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Generator;