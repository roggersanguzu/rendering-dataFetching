import Product from "@/components/product";
import Reviews from "@/components/reviews";
import { Suspense } from "react";

export default function ProductReviews() {
  return (
    <>
      <Suspense fallback={<h1>Loading Product...</h1>}>
        <Product />
      </Suspense>

      <Suspense fallback={<h1>Loading Reviews...</h1>}>
        <Reviews />
      </Suspense>
    </>
  );
}
