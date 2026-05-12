import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";

jest.mock("swr");

import useSWR from "swr";
import UserDetailCard from "@/components/UserDetailCard";
import UserPostsTodos from "@/components/UserPostsTodos";

const mockSWR = jest.mocked(useSWR);

const mockUser = {
  id: 1,
  name: "Alice Smith",
  username: "alice",
  email: "alice@test.com",
  phone: "123-456",
  website: "alice.dev",
  address: {
    street: "A St",
    suite: "1A",
    city: "LA",
    zipcode: "10001",
    geo: { lat: "", lng: "" },
  },
  company: { name: "AliceCo", catchPhrase: "Moving forward", bs: "" },
};
const mockPosts = [
  { userId: 1, id: 1, title: "First Post", body: "Hello world" },
];
const mockTodos = [
  { userId: 1, id: 1, title: "Buy milk", completed: true },
  { userId: 1, id: 2, title: "Read docs", completed: false },
];

describe("UserDetailCard", () => {
  test("renders user info fields", () => {
    render(<UserDetailCard user={mockUser} />);
    expect(screen.getByText("Alice Smith")).toBeInTheDocument();
    expect(screen.getByText("@alice")).toBeInTheDocument();
    expect(screen.getByText("alice@test.com")).toBeInTheDocument();
    expect(screen.getByText("AliceCo")).toBeInTheDocument();
  });
});

describe("UserPostsTodos", () => {
  beforeEach(() => jest.clearAllMocks());

  test("renders posts and todos", async () => {
    mockSWR.mockImplementation((key) => {
      if (typeof key === "string" && key.includes("posts"))
        return { data: mockPosts, error: null, isLoading: false };
      return { data: mockTodos, error: null, isLoading: false };
    });
    render(<UserPostsTodos userId={1} />);
    expect(await screen.findByText("First Post")).toBeInTheDocument();
  });

  test("shows loading state", () => {
    mockSWR.mockReturnValue({ data: undefined, error: null, isLoading: true });
    render(<UserPostsTodos userId={1} />);
    expect(screen.getByLabelText("Loading...")).toBeInTheDocument();
  });

  test("shows error when posts fail", async () => {
    mockSWR.mockImplementation((key) => {
      if (typeof key === "string" && key.includes("posts"))
        return { data: undefined, error: new Error("fail"), isLoading: false };
      return { data: mockTodos, error: null, isLoading: false };
    });
    render(<UserPostsTodos userId={1} />);
    expect(await screen.findByText("Failed to load posts")).toBeInTheDocument();
  });
});
