export default async function ProductsPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  return (
    <h1>
      {id} rendered at {new Date().toLocaleTimeString()}
    </h1>
  );
}
