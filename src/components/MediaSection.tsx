// import {
//   Camera,
//   CloudUpload,
//   CircleCheck,
//   GripVertical,
//   Video,
// } from "lucide-react";

// import{useState, useEffect} from "react";
// const [products, setProducts] = useState<any[]>([]);

// function MediaSection() {
//   useEffect(() => {
//   const fetchProducts = async () => {
//     const response = await fetch(
//       "https://6b1072afc997849d0c51cb87.mockapi.io/products",
//       { method: "GET" }
//     );
//     const data = await response.json();
//     setProducts(data);
//   };

//   fetchProducts();
// }, []);

//   return (
//     <div className="flex flex-col w-full pr-6 bg-white/50 rounded-xl p-6 relative mt-5">
//       <div className="flex items-center justify-between w-full">
//         <Camera className="self-center w-4 h-4 text-primary mr-1" />
//         <div className="text-xs text-darkText/50 font-semibold">
//           SECTION 02
//         </div>
//         <div className="ml-auto text-xs text-primary font-semibold bg-greish py-1 px-2 rounded-full">
//          {products.length} of 8 Uploaded
//         </div>
//       </div>

//       <h1 className="text-2xl font-semibold font-header text-primary">
//         Studio Photography &amp; Process Imagery
//       </h1>

//       {/* Uploading pics sec */}
//       <div className="bg-primary/10 mt-4 rounded-lg p-5">
//         <label
//           htmlFor="uploading"
//           className="cursor-pointer flex flex-col m-auto text-center items-center"
//         >
//           <CloudUpload className="w-8 h-8 rounded-full m-auto text-darkText mb-3 pt-2" />
//           <p className="text-darkText font-semibold">
//             Drop studio raw captures here, or{" "}
//             <span className="text-primary underline">browse your gallery</span>
//           </p>
//           <p className="text-sm text-darkText/80 max-w-lg mt-3">
//             Capture works under diffused early morning daylight. Include at
//             least one detail macro of tactile glaze and one photo of your hands
//             at the wheel.
//           </p>
//           <p className="text-xs font-semibold font-body text-darkText/60 mt-3">
//             JPG, WEBP, PNG up to 25MB • Recommended 4:5 Portrait Aspect
//           </p>
//         </label>
//         <input id="uploading" type="file" className="hidden" />
//       </div>

//       {/* Image display flex */}
//       <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
//         {products.map((img) => (
//           <div key={img.id} className="relative overflow-hidden rounded-md">
//             <img
//               src={img.image}
//               alt={img.name}
//               className="aspect-[3/4] object-cover rounded-md w-full transition-transform duration-500 hover:scale-110"
//             />
//             <span className="absolute top-1 left-1 text-xs text-darkText bg-neutral/80 px-2 py-1 rounded-full">
//               {img.badge}
//             </span>
//             <span
//               className={
//                 img.isCover
//                   ? "flex items-center justify-between absolute bottom-1 left-2 right-2 text-xs text-neutral bg-primary/80 px-2 py-1 rounded-lg font-bold"
//                   : "flex items-center justify-between absolute bottom-1 left-2 right-2 text-xs text-darkText bg-neutral/80 px-2 py-1 rounded-lg font-bold"
//               }
//             >
//               <span className="truncate">{img.label}</span>
//               {img.isCover ? (
//                 <CircleCheck className="w-3 h-3 shrink-0 ml-1 text-neutral" />
//               ) : (
//                 <GripVertical className="w-3 h-3 shrink-0 ml-1 text-darkText" />
//               )}
//             </span>
//           </div>
//         ))}
//       </div>

//       {/* Uploading reel sec */}
//       <div className="flex items-center bg-primary/10 mt-5 rounded-lg justify-between p-4 text-xs">
//         <Video className="w-6 h-6 ml-3 text-darkText shrink-0" />
//         <div className="flex flex-col ml-5">
//           <span className="text-darkText font-bold">
//             Process Video Loop (Optional)
//           </span>
//           <span className="text-darkText/70">
//             Add a 15-second ambient MP4 clip of trimming or kiln opening to
//             boost collector engagement by 43%.
//           </span>
//         </div>
//         <div>
//           <button
//             type="button"
//             className="bg-neutral/80 rounded-full font-semibold px-3 py-1.5 text-darkText transition hover:bg-primary/15 whitespace-nowrap cursor-pointer"
//           >
//             Upload Reel
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MediaSection;
import {
  Camera,
  CloudUpload,
  CircleCheck,
  GripVertical,
  Video,
} from "lucide-react";
import { useState, useEffect } from "react";

function MediaSection() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch(
        "https://6b1072afc997849d0c51cb87.mockapi.io/products",
        { method: "GET" }
      );
      const data = await response.json();
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const handleImageUpload = (e: any) => {
  const file = e.target.files[0];
  if (file) {
    const url = URL.createObjectURL(file);
    setProducts([
      ...products,
      {
        id: products.length + 1,
        name: file.name,
        image: url,
        price: "Custom",
        description: "Uploaded from device",
      },
    ]);
  }
};

  return (
    <div className="flex flex-col w-full pr-6 bg-white/50 rounded-xl p-6 relative mt-5">
      <div className="flex items-center justify-between w-full">
        <Camera className="self-center w-4 h-4 text-primary mr-1" />
        <div id="sec2" className="text-xs text-darkText/50 font-semibold scroll-mt-40">
          SECTION 02
        </div>
        <div className="ml-auto text-xs text-primary font-semibold bg-greish py-1 px-2 rounded-full">
          {products.length} of 8 Uploaded
        </div>
      </div>

      <h1 className="text-2xl font-semibold font-header text-primary">
        Studio Photography &amp; Process Imagery
      </h1>

      {/* Uploading pics sec */}
      <div className="bg-primary/10 mt-4 rounded-lg p-5">
        <label
          htmlFor="uploading"
          className="cursor-pointer flex flex-col m-auto text-center items-center"
        >
          <CloudUpload className="w-8 h-8 rounded-full m-auto text-darkText mb-3 pt-2" />
          <p className="text-darkText font-semibold">
            Drop studio raw captures here, or{" "}
            <span className="text-primary underline">browse your gallery</span>
          </p>
          <p className="text-sm text-darkText/80 max-w-lg mt-3">
            Capture works under diffused early morning daylight. Include at
            least one detail macro of tactile glaze and one photo of your hands
            at the wheel.
          </p>
          <p className="text-xs font-semibold font-body text-darkText/60 mt-3">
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

      {/* Image display flex */}
      <div className="flex flex-wrap gap-3 mt-4">
  {products.map((img, index) => {
    const isCover = index === 0;

    return (
      <div
        key={img.id}
        className="relative overflow-hidden rounded-md w-[calc(50%-6px)] sm:w-[calc(25%-9px)]"
      >
        <img
          src={img.image}
          alt={img.name}
          className="aspect-[3/4] object-cover rounded-md w-full transition-transform duration-500 hover:scale-110"
        />
        {img.price && (
          <span className="absolute top-1 left-1 text-xs text-darkText bg-neutral/80 px-2 py-1 rounded-full">
            {img.price}
          </span>
        )}
        <span
          className={
            isCover
              ? "flex items-center justify-between absolute bottom-1 left-2 right-2 text-xs text-neutral bg-primary/80 px-2 py-1 rounded-lg font-bold"
              : "flex items-center justify-between absolute bottom-1 left-2 right-2 text-xs text-darkText bg-neutral/80 px-2 py-1 rounded-lg font-bold"
          }
        >
          <span className="truncate">{img.name}</span>
          {isCover ? (
            <CircleCheck className="w-3 h-3 shrink-0 ml-1 text-neutral" />
          ) : (
            <GripVertical className="w-3 h-3 shrink-0 ml-1 text-darkText" />
          )}
        </span>
      </div>
    );
  })}
</div>

      {/* Uploading reel sec */}
      <div className="flex items-center bg-primary/10 mt-5 rounded-lg justify-between p-4 text-xs">
        <Video className="w-6 h-6 ml-3 text-darkText shrink-0" />
        <div className="flex flex-col ml-5">
          <span className="text-darkText font-bold">
            Process Video Loop (Optional)
          </span>
          <span className="text-darkText/70">
            Add a 15-second ambient MP4 clip of trimming or kiln opening to
            boost collector engagement by 43%.
          </span>
        </div>
        <div>
          <button
            type="button"
            className="bg-neutral/80 rounded-full font-semibold px-3 py-1.5 text-darkText transition hover:bg-primary/15 whitespace-nowrap cursor-pointer"
          >
            Upload Reel
          </button>
        </div>
      </div>
    </div>
  );
}

export default MediaSection;