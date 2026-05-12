const BASE = "https://jsonplaceholder.typicode.com";

export const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
};

export const API = {
  users: `${BASE}/users`,
  user: (id: string | number) => `${BASE}/users/${id}`,
  posts: `${BASE}/posts`,
  todos: `${BASE}/todos`,
  userPosts: (id: string | number) => `${BASE}/posts?userId=${id}`,
  userTodos: (id: string | number) => `${BASE}/todos?userId=${id}`,
};
