import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

const Gallery = () => {
  const [images, setImages] = useState([]);

  const loadImages = () => {
    const savedImages =
      JSON.parse(localStorage.getItem("promptpixImages")) || [];
    setImages(savedImages);
  };

  useEffect(() => {
    loadImages();

    const interval = setInterval(() => {
      loadImages();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="gallery" className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-3">Generated Gallery</h2>
      <p className="text-slate-400 mb-8">
        Your simulated AI-generated images will appear here.
      </p>

      {images.length === 0 ? (
        <div className="bg-white/10 border border-white/10 rounded-3xl p-10 text-center text-slate-400">
          No images yet. Generate your first preview.
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {images.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid bg-white/10 border border-white/10 rounded-3xl overflow-hidden"
            >
              <img
                src={item.image}
                alt="Generated"
                className="w-full object-cover"
              />

              <div className="p-4">
                <p className="text-sm text-slate-300">{item.prompt}</p>

                {item.favorite && (
                  <p className="flex items-center gap-2 text-pink-400 mt-3 text-sm">
                    <Heart size={16} /> Favorite
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Gallery;