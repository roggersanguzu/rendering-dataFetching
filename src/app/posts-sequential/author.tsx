type Author = {
  id: number;
  name: string;
};
export async function Author({ userId }: { userId: number }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/users/${userId}`,
  );
  const author: Author = await res.json();
  return (
    <div className="border p-4 rounded shadow">
      Written by: <p>{""}</p>
      <span className="font-semibold text-grey-700 hover:text-grey-900">
        Author: {author.name}
      </span>
    </div>
  );
}
