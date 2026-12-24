export interface Community {
  id: string;
  name: string;
  description: string;
  category: string;
  memberCount: number;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function fetchCommunities(signal?: AbortSignal): Promise<Community[]> {
  const response = await fetch("/api/communities", { signal });

  if (!response.ok) {
    throw new ApiError(
      `Failed to load communities (HTTP ${response.status})`,
      response.status
    );
  }

  const data: unknown = await response.json();
  if (Array.isArray(data)) {
    return data as Community[];
  }

  if (
    typeof data === "object" &&
    data !== null &&
    "communities" in data &&
    Array.isArray((data as { communities: unknown }).communities)
  ) {
    return (data as { communities: Community[] }).communities;
  }

  throw new Error("Unexpected response shape from /api/communities");
}

export async function fetchCommunityById(
  id: string,
  signal?: AbortSignal
): Promise<Community> {
  const response = await fetch(`/api/communities/${encodeURIComponent(id)}`, {
    signal,
  });

  if (!response.ok) {
    throw new ApiError(
      response.status === 404
        ? "Community not found"
        : `Failed to load community (HTTP ${response.status})`,
      response.status
    );
  }

  return (await response.json()) as Community;
}
