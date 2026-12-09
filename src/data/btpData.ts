import { Compass, Building2, Landmark, Paintbrush, ClipboardCheck, type LucideIcon } from "lucide-react";

import btpHeroBanner from "../assets/images/btp_hero_banner_1796821404600.jpg";
import btpArchitectureImg from "../assets/images/btp_architecture_studies_1796821405059.jpg";
import btpBuildingImg from "../assets/images/btp_building_construction_1796821405085.jpg";
import btpCivilImg from "../assets/images/btp_civil_engineering_1796821405612.jpg";
import btpRenovationImg from "../assets/images/btp_renovation_interior_1796821407923.jpg";

/**
 * Configuration centralisée du pôle Bâtiments & Travaux Publics (BTP).
 * Pour remplacer une image d'illustration par vos photos de chantier réelles,
 * modifiez simplement l'URL ou l'import correspondant ci-dessous.
 */

export const BTP_WHATSAPP_NUMBER = "23795551954";
export const IT_WHATSAPP_NUMBER = "237680233414";

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = BTP_WHATSAPP_NUMBER
): string {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export const BTP_HERO_IMAGE = btpHeroBanner;

const BTP_ARCHITECTURE_IMAGE =
  "https://ik.imagekit.io/t0vanxkvk/Heavenly/architectural-drafting-blueprint-to-3d.jpg?updatedAt=1796823171061";

const BTP_BUILDING_IMAGE =
  "https://ik.imagekit.io/t0vanxkvk/Heavenly/service-constructionss.webp?updatedAt=1796824693453";

const BTP_CIVIL_IMAGE =
  "https://ik.imagekit.io/t0vanxkvk/Heavenly/batiment-travaux-publics-331.webp?updatedAt=1796824119289";

const BTP_SUPERVISION_IMAGE =
  "https://ik.imagekit.io/t0vanxkvk/Heavenly/Construction%20engineers%20with%20rolled%20plans(1).jpg?updatedAt=1796822565691";

export type BtpSubserviceKey =
  | "architecture"
  | "building"
  | "civil"
  | "renovation"
  | "supervision";

export interface BtpSubserviceConfig {
  id: BtpSubserviceKey;
  number: string;
  image: string;
  icon: LucideIcon;
}

export const BTP_SUBSERVICES: BtpSubserviceConfig[] = [
  {
    id: "architecture",
    number: "01",
    image: BTP_ARCHITECTURE_IMAGE,
    icon: Compass,
  },
  {
    id: "building",
    number: "02",
    image: BTP_BUILDING_IMAGE,
    icon: Building2,
  },
  {
    id: "civil",
    number: "03",
    image: BTP_CIVIL_IMAGE,
    icon: Landmark,
  },
  {
    id: "renovation",
    number: "04",
    image: btpRenovationImg,
    icon: Paintbrush,
  },
  {
    id: "supervision",
    number: "05",
    image: BTP_SUPERVISION_IMAGE,
    icon: ClipboardCheck,
  },
];

export type BtpProcessStepKey =
  | "study"
  | "design"
  | "costing"
  | "execution"
  | "handover";

export interface BtpProcessStepConfig {
  id: BtpProcessStepKey;
  number: string;
}

export const BTP_PROCESS_STEPS: BtpProcessStepConfig[] = [
  { id: "study", number: "01" },
  { id: "design", number: "02" },
  { id: "costing", number: "03" },
  { id: "execution", number: "04" },
  { id: "handover", number: "05" },
];

export type BtpProjectCategory = "architecture" | "building" | "civil" | "renovation";

export type BtpProjectKey =
  | "residence_horizons"
  | "villa_belvedere"
  | "ouvrage_ouest"
  | "siege_rehabilitation";

export interface BtpProjectConfig {
  id: BtpProjectKey;
  category: BtpProjectCategory;
  image: string;
}

export const BTP_PROJECTS: BtpProjectConfig[] = [
  {
    id: "residence_horizons",
    category: "building",
    image: btpBuildingImg,
  },
  {
    id: "villa_belvedere",
    category: "architecture",
    image: btpArchitectureImg,
  },
  {
    id: "ouvrage_ouest",
    category: "civil",
    image: btpCivilImg,
  },
  {
    id: "siege_rehabilitation",
    category: "renovation",
    image: btpRenovationImg,
  },
];
