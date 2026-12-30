import { Decor } from "@/components/fetes/Decor";
import { EnTete } from "@/components/structure/EnTete";
import { FocusTitre } from "@/components/structure/FocusTitre";
import { LienEvitement } from "@/components/structure/LienEvitement";
import { PiedDePage } from "@/components/structure/PiedDePage";
import { menu, rendezVous, rubriques } from "@/content/navigation";
import { lisLiensOuverts } from "@/lib/strapi/ouverture";

/** Cadre commun aux pages du site : il reste en place quand on change de page. */
export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const ouvert = await lisLiensOuverts();
  return (
    <>
      <LienEvitement />
      <EnTete menu={menu.filter(ouvert)} rendezVous={ouvert(rendezVous)} rubriques={rubriques} />
      <main id="contenu" tabIndex={-1}>
        {children}
      </main>
      <PiedDePage />
      <FocusTitre />
      <Decor place="panier" />
    </>
  );
}
