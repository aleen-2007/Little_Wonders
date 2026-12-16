import {
  Camera,
  CloudUpload,
  CircleCheck,
  GripVertical,
  Video,
} from "lucide-react";
import { useState, useEffect } from "react";

interface ProductMediaItem {
  id: string | number;
  name: string;
  image: string;
  price?: string | number;
  description?: string;
}

function MediaSection() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [products, setProducts] = useState<ProductMediaItem[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      const response = await fetch(
        "https://6b1072afc997849d0c51cb87.mockapi.io/products",
        { method: "GET" }
      );
      const data: ProductMediaItem[] = await response.json();
      setProducts(data);
      setIsLoading(false);
    };

    fetchProducts();
  }, []);

  const handleImageUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setProducts((prev) => [
        ...prev,
        {
          id: `${file.name}-${Date.now()}`,
          name: file.name,
          image: url,
          price: "Custom",
          description: "Uploaded from device",
        },
      ]);
    }
    e.target.value = "";
  };

  if (isLoading) {
    return (
      <div className="w-full p-6 sm:p-8 min-h-[40vh] flex items-center justify-center">
        <p className="text-lg sm:text-2xl font-bold text-darkText">Loading...</p>
      </div>
    );
  }

  return (
    <section className="flex flex-col w-full min-w-0 bg-white/50 rounded-xl p-4 sm:p-6 mt-5">
  
      <div className="flex flex-wrap items-center justify-between gap-2 w-full">
        <div className="flex items-center gap-1.5">
          <Camera className="w-4 h-4 text-primary shrink-0" />
          <span
            id="sec2"
            className="text-xs text-darkText/50 font-semibold scroll-mt-32"
          >
            SECTION 02
          </span>
        </div>

        <span className="text-xs text-primary font-semibold bg-greish py-1 px-2.5 rounded-full shrink-0">
          {products.length} of 8 Uploaded
        </span>
      </div>

      <h1 className="text-xl sm:text-2xl font-semibold font-header text-primary mt-2">
        Studio Photography &amp; Process Imagery
      </h1>

      <div className="bg-primary/10 mt-4 rounded-lg p-4 sm:p-5 w-full min-w-0">
        <label
          htmlFor="uploading"
          className="cursor-pointer flex flex-col m-auto text-center items-center"
        >
          <CloudUpload className="w-7 h-7 sm:w-8 sm:h-8 text-darkText mb-2.5 shrink-0" />
          <p className="text-xs sm:text-sm text-darkText font-semibold leading-relaxed">
            Drop studio raw captures here, or{" "}
            <span className="text-primary underline">browse your gallery</span>
          </p>
          <p className="text-xs sm:text-sm text-darkText/80 max-w-lg mt-2 sm:mt-3 leading-relaxed">
            Capture works under diffused early morning daylight. Include at
            least one detail macro of tactile glaze and one photo of your hands
            at the wheel.
          </p>
          <p className="text-[11px] sm:text-xs font-semibold font-body text-darkText/60 mt-2.5 sm:mt-3">
            JPG, WEBP, PNG up to 25MB • Recommended 4:5 Portrait Aspect
          </p>
        </label>
        <input
          id="uploading"
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>


      <div className="flex flex-wrap gap-3 sm:gap-4 mt-4 w-full min-w-0">
        {products.map((img, index) => {
          const isCover = index === 0;

          return (
            <div
              key={img.id}
             className="relative overflow-hidden rounded-md flex-1 basis-36 sm:basis-44 min-w-0 bg-greish/40"
            >
              <img
                src={img.image}
                alt={img.name}
                className="aspect-[3/4] object-cover rounded-md w-full transition-transform duration-500 hover:scale-105"
              />

              {img.price && (
                <span className="absolute top-2 left-2 text-[11px] sm:text-xs text-darkText bg-neutral/85 px-2 py-0.5 rounded-full font-medium">
                  {img.price}
                </span>
              )}

              <span
                className={
                  isCover
                    ? "flex items-center justify-between gap-1 absolute bottom-2 left-2 right-2 text-[11px] sm:text-xs text-neutral bg-primary/85 px-2 py-1 rounded-lg font-bold"
                    : "flex items-center justify-between gap-1 absolute bottom-2 left-2 right-2 text-[11px] sm:text-xs text-darkText bg-neutral/85 px-2 py-1 rounded-lg font-bold"
                }
              >
                <span className="truncate min-w-0">{img.name}</span>
                {isCover ? (
                  <CircleCheck className="w-3.5 h-3.5 shrink-0 text-neutral" />
                ) : (
                  <GripVertical className="w-3.5 h-3.5 shrink-0 text-darkText" />
                )}
              </span>
            </div>
          );
        })}
      </div>

  
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-primary/10 mt-5 rounded-lg p-4 text-xs w-full min-w-0">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <Video className="w-6 h-6 text-darkText shrink-0 mt-0.5 sm:mt-0" />
          <div className="flex flex-col min-w-0">
            <span className="text-darkText font-bold text-xs sm:text-sm">
              Process Video Loop (Optional)
            </span>
            <span className="text-darkText/70 mt-0.5 leading-relaxed">
              Add a 15-second ambient MP4 clip of trimming or kiln opening to
              boost collector engagement by 43%.
            </span>
          </div>
        </div>

        <button
          type="button"
          className="w-full sm:w-auto bg-neutral/80 rounded-full font-semibold px-3.5 py-2 text-darkText transition hover:bg-primary/15 whitespace-nowrap cursor-pointer shrink-0"
        >
          Upload Reel
        </button>
      </div>
    </section>
  );
}

export default MediaSection;