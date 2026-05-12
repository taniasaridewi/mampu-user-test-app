export interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: { lat: string; lng: string };
}

export interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website: string;
  company: Company;
}

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export interface UserActivity {
  totalPosts: number;
  completedTodos: number;
  pendingTodos: number;
}

export interface UserWithActivity extends User {
  activity: UserActivity;
}

export type SortField = "name" | "pendingTodos" | "totalPosts";
export type SortOrder = "asc" | "desc";
export type FilterType = "all" | "hasPending" | "noCompleted";
