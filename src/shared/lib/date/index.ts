import {
  addDays,
  addMinutes,
  endOfDay,
  format,
  isBefore,
  isSameDay,
} from "date-fns";
import { ru } from "date-fns/locale";

export const getDateDetails = (dateString: string) => {
  const date = new Date(dateString);

  return {
    day: format(date, "DD", { locale: ru }),
    month: format(date, "MMMM", { locale: ru }),
    year: format(date, "YYYY", { locale: ru }),
    time: format(date, "HH:mm", { locale: ru }),
  };
};
