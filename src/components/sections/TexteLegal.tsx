import Link from "next/link";
import { ancres } from "@/lib/ancres";
import { dateEnFrancais } from "@/lib/dates";
import { filDAriane, type Donnee } from "@/lib/donnees-structurees";
import { lisPageLegale } from "@/lib/strapi/legales";
import { introuvable } from "@/lib/strapi/redirections";
import { partiesLegales, type Bloc, type Morceau } from "@/lib/texte-legal";
import { insecables } from "@/lib/typographie";
import { Page } from "../structure/Page";
import { Sommaire } from "../ui/Sommaire";
import styles from "./TexteLegal.module.css";
import { TexteLong } from "./TexteLong";
import { TitrePage } from "./TitrePage";

type Props = {
  adresse: string;
  /** Pour les moteurs de recherche, en plus du chemin de la page */
  donnees?: Donnee[];
};

/** Page légale entière : son titre, sa date de mise à jour, son sommaire et ses parties. */
export async function TexteLegal({ adresse, donnees = [] }: Props) {
  const { nom, misAJour, texte } = (await lisPageLegale(adresse)) ?? (await introuvable(adresse));
  const parties = partiesLegales(texte);
  const sommaire = ancres(parties.map(({ titre }) => titre));
  return (
    <Page donnees={[filDAriane({ texte: nom, href: adresse }), ...donnees]}>
      <TitrePage titre={nom} intro={misAJour && `Mise à jour\u00a0: ${dateEnFrancais(misAJour)}`} />
      <TexteLong nomSommaire="Sommaire" sommaire={<Sommaire parties={sommaire} />}>
        {parties.map(({ titre, blocs }, rang) => [
          <h2 key={sommaire[rang].id} id={sommaire[rang].id} tabIndex={-1}>
            {insecables(titre)}
          </h2>,
          ...blocs.map((bloc, i) => <BlocLegal key={`${sommaire[rang].id}-${i}`} bloc={bloc} />),
        ])}
      </TexteLong>
    </Page>
  );
}

function BlocLegal({ bloc }: { bloc: Bloc }) {
  if ("paragraphe" in bloc) return <p>{bloc.paragraphe.map(enLigne)}</p>;
  return (
    <ul className={styles.liste}>
      {bloc.liste.map((ligne, i) => (
        <li key={i}>{ligne.map(enLigne)}</li>
      ))}
    </ul>
  );
}

function enLigne(morceau: Morceau, i: number) {
  if (typeof morceau === "string") return insecables(morceau);
  if ("manque" in morceau) {
    return (
      <mark key={i} className={styles.manque}>
        {insecables(morceau.manque)}
      </mark>
    );
  }
  // Une page du site s'ouvre sans rechargement ; un autre site, un téléphone ou un e-mail, non
  const Balise = morceau.href.startsWith("/") ? Link : "a";
  return (
    <Balise key={i} href={morceau.href} className={styles.lien}>
      {morceau.texte}
    </Balise>
  );
}
