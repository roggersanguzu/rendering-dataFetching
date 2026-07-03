import Link from "next/link";
export default function Products() {
  return (
    <>
      <h1>This is the Products Page</h1>
      <Link href="/products/1">Product 1</Link>
      <Link href="/products/2">Product 2</Link>
      <Link href="/products/3">Product 3</Link>
      <Link href="/products/4">Product 4</Link>
    </>
  );
}
