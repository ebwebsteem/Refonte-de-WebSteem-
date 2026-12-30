import type { ReseauSocial } from "@/types/contenus";

/** Tracés dans un carré de 24. */
const traces: Record<ReseauSocial["id"], React.ReactNode> = {
  linkedin: (
    <>
      <path d="M4 9.5h3.6V20H4zM10 9.5h3.4V11c.7-1.1 1.9-1.8 3.3-1.8 2.4 0 3.8 1.6 3.8 4.4V20h-3.6v-5.8c0-1.3-.6-2-1.6-2-1.1 0-1.8.8-1.8 2.2V20H10z" />
      <circle cx="5.8" cy="5.6" r="1.8" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="4.6" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="16.9" cy="7.1" r=".6" />
    </>
  ),
  facebook: (
    <path d="M9.6 21v-7.6H7V10h2.6V7.9C9.6 5 11.2 3.4 14 3.4c.9 0 1.7.1 2.4.2v3h-1.5c-1.3 0-1.7.6-1.7 1.6V10h3.1l-.5 3.4h-2.6V21z" />
  ),
  youtube: (
    <>
      <rect x="2.6" y="5.4" width="18.8" height="13.2" rx="3.6" />
      <path d="M10.2 9.2v5.6l4.8-2.8z" />
    </>
  ),
};

/** Icône au trait d'un réseau social. Sa couleur se règle avec « stroke ». */
export function IconeReseau({ id }: Pick<ReseauSocial, "id">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {traces[id]}
    </svg>
  );
}
