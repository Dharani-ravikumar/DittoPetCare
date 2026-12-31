
import ProductDetailsClient from "./ProductDetailsClient";

export default async function ProductDetailsPage({ params, searchParams }) {
  const { slug } = await params;
  const { model } = await searchParams;
  const modelId = Array.isArray(model) ? model[0] : model;

  return (
    <ProductDetailsClient
      key={`${slug}-${modelId ?? ""}`}
      slug={slug}
      modelId={modelId}
    />
  );
}
