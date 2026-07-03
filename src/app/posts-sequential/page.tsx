import { Author } from "./author";
import { Suspense } from "react";
type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};
export default async function PostSequential() {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate a delay
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await res.json();
  const filteredPosts = posts.filter((post) => post.userId % 10 === 1);
  return (
    <div className="p-4" max-w-7xl mx-auto>
      <h1 className="text-2xl font-bold mb-4">Posts List</h1>
      <div className="grid grid-cols-1 md:grid-cols-2  gap-8">
        {filteredPosts.map((post) => (
          <div key={post.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p>{post.body}</p>
            <Suspense fallback={<div>Loading author...</div>}>
              <Author userId={post.userId} />
            </Suspense>
          </div>
        ))}
      </div>
    </div>
  );
}
