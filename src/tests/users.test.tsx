import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

jest.mock("swr");
jest.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: jest.fn() }),
}));

import useSWR from "swr";
import UsersClient from "@/components/UsersClient";

const mockSWR = jest.mocked(useSWR);

const mockUsers = [
  {
    id: 1,
    name: "Alice Smith",
    username: "alice",
    email: "alice@test.com",
    phone: "111",
    website: "alice.dev",
    address: {
      street: "A St",
      suite: "1",
      city: "LA",
      zipcode: "10001",
      geo: { lat: "", lng: "" },
    },
    company: { name: "AliceCo", catchPhrase: "Go", bs: "" },
  },
  {
    id: 2,
    name: "Bob Jones",
    username: "bob",
    email: "bob@test.com",
    phone: "222",
    website: "bob.io",
    address: {
      street: "B St",
      suite: "2",
      city: "NY",
      zipcode: "20002",
      geo: { lat: "", lng: "" },
    },
    company: { name: "BobCo", catchPhrase: "Win", bs: "" },
  },
];
const mockPosts = [
  { userId: 1, id: 1, title: "Post 1", body: "Body 1" },
  { userId: 1, id: 2, title: "Post 2", body: "Body 2" },
];
const mockTodos = [
  { userId: 1, id: 1, title: "Todo 1", completed: true },
  { userId: 1, id: 2, title: "Todo 2", completed: false },
  { userId: 2, id: 3, title: "Todo 3", completed: false },
];

const setupMocks = () => {
  mockSWR.mockImplementation((key) => {
    if (typeof key === "string" && key.includes("/users"))
      return { data: mockUsers, error: null, isLoading: false } as any;
    if (typeof key === "string" && key.includes("/posts"))
      return { data: mockPosts, error: null, isLoading: false } as any;
    if (typeof key === "string" && key.includes("/todos"))
      return { data: mockTodos, error: null, isLoading: false } as any;
    return { data: undefined, error: null, isLoading: false } as any;
  });
};

describe("UsersClient", () => {
  beforeEach(() => jest.clearAllMocks());

  test("renders users with activity signals", async () => {
    setupMocks();
    render(<UsersClient />);
    const aliceElements = await screen.findAllByText("Alice Smith");
    expect(aliceElements.length).toBeGreaterThan(0);
    const bobElements = await screen.findAllByText("Bob Jones");
    expect(bobElements.length).toBeGreaterThan(0);
  });

  test("shows loading skeleton", () => {
    mockSWR.mockReturnValue({
      data: undefined,
      error: null,
      isLoading: true,
    } as any);
    render(<UsersClient />);
    expect(screen.getByLabelText("Loading...")).toBeInTheDocument();
  });

  test("shows error state", () => {
    mockSWR.mockReturnValue({
      data: undefined,
      error: new Error("fail"),
      isLoading: false,
    } as any);
    render(<UsersClient />);
    expect(screen.getByText("Failed to load data")).toBeInTheDocument();
  });

  test("shows empty state when no results", async () => {
    mockSWR.mockImplementation(
      () => ({ data: [], error: null, isLoading: false }) as any,
    );
    render(<UsersClient />);
    expect(await screen.findByText(/No users match/)).toBeInTheDocument();
  });
});
