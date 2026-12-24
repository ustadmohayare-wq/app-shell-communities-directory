import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ApiError,
  fetchCommunityById,
  type Community,
} from "./communitiesApi";
import { NotFoundPage } from "./NotFoundPage";

export function CommunityPage() {
  const { id } = useParams<{ id: string }>();
  const [community, setCommunity] = useState<Community | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCommunity = useCallback(
    async (communityId: string, signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      setNotFound(false);

      try {
        const item = await fetchCommunityById(communityId, signal);
        setCommunity(item);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        if (err instanceof ApiError && err.status === 404) {
          setNotFound(true);
          return;
        }
        setError(
          err instanceof Error ? err.message : "Unable to load community."
        );
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setNotFound(true);
      return;
    }

    const controller = new AbortController();
    void loadCommunity(id, controller.signal);
    return () => controller.abort();
  }, [id, loadCommunity]);

  if (!loading && notFound) {
    return <NotFoundPage />;
  }

  return (
    <section>
      <nav aria-label="Breadcrumb">
        <Link to="/communities">Back to Communities</Link>
      </nav>

      {loading && <p role="status">Loading community...</p>}

      {!loading && error && (
        <div role="alert">
          <p>{error}</p>
          {id && (
            <button type="button" onClick={() => void loadCommunity(id)}>
              Retry
            </button>
          )}
        </div>
      )}

      {!loading && !error && community && (
        <>
          <h1>{community.name}</h1>
          <p>
            <strong>Category:</strong> {community.category}
          </p>
          <p>
            <strong>Members:</strong> {community.memberCount}
          </p>
          <p>{community.description}</p>
        </>
      )}
    </section>
  );
}
