
import ProductDetailsClient from "./ProductDetailsClient";

export default async function ProductDetailsPage({ params, searchParams }) {
  const { slug } = await params;
  const { model, color } = await searchParams;
  const modelId = Array.isArray(model) ? model[0] : model;
  const colorName = Array.isArray(color) ? color[0] : color;

  return (
    <ProductDetailsClient
      key={`${slug}-${modelId ?? ""}-${colorName ?? ""}`}
      slug={slug}
      modelId={modelId}
      colorName={colorName}
    />
  );
}
