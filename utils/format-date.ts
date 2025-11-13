import { format, formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export const formatDate = (date: string): string => {
  const dateObj = new Date(date);

  return format(dateObj, "dd/MM/yyyy 'ás' HH'h':mm", { locale: ptBR });
};

export const formatDistanceRelative = (date: string): string => {
  const dateObj = new Date(date);
  return formatDistanceToNow(dateObj, { addSuffix: true, locale: ptBR });
};
