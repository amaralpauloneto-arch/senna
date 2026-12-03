import { Calendar, GraduationCap, Music } from "lucide-react";

/**
 * Metadados de cada categoria de vídeo — mantém rótulos, ícones e cores
 * centralizados para a página, os cards e os itens salvos.
 */
export const VIDEO_CATEGORIES = {
  aula: {
    label: "Aula",
    plural: "Aulas",
    description: "Prévias de aulas para conhecer o professor antes de agendar.",
    icon: GraduationCap,
    badgeClass: "bg-brand-100 text-brand-800",
  },
  musica: {
    label: "Música",
    plural: "Músicas",
    description: "Videoclipes, visualizers e lançamentos dos músicos da rede.",
    icon: Music,
    badgeClass: "bg-brand-600 text-cream",
  },
  evento: {
    label: "Evento",
    plural: "Eventos",
    description: "Aftermovies e registros de shows e encontros ao vivo.",
    icon: Calendar,
    badgeClass: "bg-[#eef4e9] text-[#38683f]",
  },
};

export const VIDEO_CATEGORY_ORDER = ["aula", "musica", "evento"];
