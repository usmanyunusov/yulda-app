import {
  addDays,
  addMinutes,
  endOfDay,
  format,
  formatISO,
  getDay,
  isBefore,
  isSameDay,
} from "date-fns";
import { ru } from "date-fns/locale";

export const formatDateShortMonth = (dataStr: string) => {
  const date = new Date(dataStr);
  const shortMonths = [
    "янв",
    "фев",
    "мар",
    "апр",
    "мая",
    "июн",
    "июл",
    "авг",
    "сен",
    "окт",
    "ноя",
    "дек",
  ];
  return `${date.getDate()} ${shortMonths[date.getMonth()]}`;
};

export const formatDateWeekName = (date: Date) => {
  const weekNames = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];
  return `${weekNames[getDay(date)]}`;
};

export const formatISODateUTC = (dateString: string) => {
  return formatISO(new Date(dateString));
};

export const formatISODate = (date: Date) => {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  return `${year}-${month}-${day}T00:00:00.000Z`;
};

export const formatTime = (date: Date) => {
  const minutes = date.getMinutes() >= 30 ? "30" : "00";
  const hours = date.getHours();

  return `${hours}:${minutes}`;
};

export function getNextTwoWeeksDates() {
  const date = new Date();
  const dates: {
    short: string;
    date: string;
    iso_date: string;
    day: string;
    weekName: string;
  }[] = [];

  for (let i = 0; i <= 14; i++) {
    const currentDate = addDays(date, i);

    dates.push({
      short: formatDateShortMonth(formatISODate(currentDate)),
      day: format(currentDate, "d", { locale: ru }),
      date: currentDate.toISOString(),
      iso_date: formatISODate(currentDate),
      weekName: formatDateWeekName(currentDate),
    });
  }

  return dates;
}

export function getThirtyMinuteIntervals(dateString: string) {
  let date = new Date(dateString);
  const intervals: {
    short: string;
    date: Date;
    hours: number;
    minuts: number;
  }[] = [];

  date.setHours(0, 0, 0, 0);

  if (isSameDay(date, new Date())) {
    const now = new Date();
    date.setHours(now.getHours(), now.getMinutes(), now.getSeconds(), 0);
  }

  const minutes = date.getMinutes();

  date.setMinutes(
    minutes % 30 === 0 ? minutes : minutes + (30 - (minutes % 30)),
    0,
    0
  );

  const endTime = endOfDay(date);

  while (isBefore(date, endTime) || date.getTime() === endTime.getTime()) {
    intervals.push({
      short: format(date, "HH:mm", { locale: ru }),
      date,
      hours: date.getHours(),
      minuts: date.getMinutes(),
    });

    date = addMinutes(date, 30);
  }

  return intervals;
}
