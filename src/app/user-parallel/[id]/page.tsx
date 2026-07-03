type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type Album = {
  userId: number;
  id: number;
  title: string;
};

async function getUserPosts(userId: string): Promise<Post[]> {
  // Fixed the syntax error here (properly wrapping the executor function)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
  );
  return res.json();
}

async function getUserAlbums(userId: string): Promise<Album[]> {
  // Added the same 1-second delay here before fetching albums
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const res = await fetch(
    `https://jsonplaceholder.typicode.com/albums?userId=${userId}`,
  );
  return res.json();
}

export default async function UserProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const postsData = getUserPosts(id);
  const albumsData = getUserAlbums(id);

  // Since you are using Promise.all, both delays will run in parallel.
  // The total wait time for the page to load will be roughly 1 second total, not 2.
  const [posts, albums] = await Promise.all([postsData, albumsData]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">User Profile</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-2">Posts</h2>
          <ul>
            {posts.map((post: Post) => (
              <li key={post.id} className="mb-4">
                <h3 className="font-semibold">{post.title}</h3>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">Albums</h2>
          <ul>
            {albums.map((album: Album) => (
              <li key={album.id}>{album.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
