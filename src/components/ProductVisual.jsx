import { useState } from "react";

function ProductVisual({ product, className }) {
  const [failedImageUrl, setFailedImageUrl] = useState("");
  const imageUrl = typeof product.imageUrl === "string" ? product.imageUrl.trim() : "";

  return (
    <div className={`${className} product-visual`} aria-hidden="true">
      {imageUrl && imageUrl !== failedImageUrl ? (
        <img src={imageUrl} alt="" onError={() => setFailedImageUrl(imageUrl)} />
      ) : (
        product.icon || "📦"
      )}
    </div>
  );
}

export default ProductVisual;
