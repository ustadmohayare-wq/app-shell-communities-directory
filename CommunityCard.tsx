import { Link } from "react-router-dom";
import type { Community } from "./communitiesApi";

interface CommunityCardProps {
  community: Community;
}

export function CommunityCard({ community }: CommunityCardProps) {
  return (
    <article>
      <h2>
        <Link to={`/communities/${community.id}`}>{community.name}</Link>
      </h2>
      <p>{community.category}</p>
      <p>{community.description}</p>
      <span>{community.memberCount} members</span>
    </article>
  );
}
