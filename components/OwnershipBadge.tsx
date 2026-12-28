import { OWNERSHIP, type ProjectOwnership } from "@/lib/data";

/**
 * Says whether a project is my own or a client project I contributed to.
 * Shown wherever a project appears, so the two are never confused.
 */
export default function OwnershipBadge({
  ownership,
  compact = false,
}: {
  ownership: ProjectOwnership;
  /** Short wording, for tight spaces such as cards. */
  compact?: boolean;
}) {
  const { label, short } = OWNERSHIP[ownership];

  return (
    <span className="ownership-badge" data-ownership={ownership} title={label}>
      <span className="ownership-badge-dot" aria-hidden="true" />
      {compact ? short : label}
    </span>
  );
}
