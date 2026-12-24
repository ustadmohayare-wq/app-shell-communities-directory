import { useCallback, useEffect, useMemo, useState } from "react";
import { ApiError, fetchCommunities, type Community } from "./communitiesApi";
import { CommunityCard } from "./CommunityCard";

export function CommunitiesPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const loadCommunities = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError(null);

    try {
      const items = await fetchCommunities(signal);
      setCommunities(items);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setError(
        err instanceof ApiError || err instanceof Error
          ? err.message
          : "Unable to load communities."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadCommunities(controller.signal);
    return () => controller.abort();
  }, [loadCommunities]);

  const categories = useMemo(() => {
    const unique = new Set(communities.map((c) => c.category));
    return ["All", ...Array.from(unique)];
  }, [communities]);

  const filteredCommunities = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return communities.filter((community) => {
      const matchesCategory =
        selectedCategory === "All" || community.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!normalized) {
        return true;
      }

      return (
        community.name.toLowerCase().includes(normalized) ||
        community.description.toLowerCase().includes(normalized) ||
        community.category.toLowerCase().includes(normalized)
      );
    });
  }, [communities, query, selectedCategory]);

  const hasActiveFilters = query.trim().length > 0 || selectedCategory !== "All";

  return (
    <section>
      <header>
        <h1>Communities</h1>
        <p>Browse active communities and open a space to view details.</p>
      </header>

      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="community-search">Search</label>
        <input
          id="community-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, topic, or category"
        />

        <label htmlFor="community-category">Category</label>
        <select
          id="community-category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
            }}
          >
            Reset filters
          </button>
        )}
      </form>

      {!loading && !error && (
        <p aria-live="polite">
          Showing {filteredCommunities.length} of {communities.length} communities
        </p>
      )}

      {loading && <p role="status">Loading communities...</p>}

      {!loading && error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => void loadCommunities()}>
            Retry
          </button>
        </div>
      )}

      {!loading && !error && filteredCommunities.length === 0 && (
        <p>No communities match your search.</p>
      )}

      {!loading && !error && filteredCommunities.length > 0 && (
        <ul aria-label="Communities list">
          {filteredCommunities.map((community) => (
            <li key={community.id}>
              <CommunityCard community={community} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
