export type StorageType = "localStorage" | "cookie" | "none" | undefined;

export interface CookieSchema {
  storageProvider?: "cookie";
  defaultValue?: string;
  expires: number;
  domain: string;
  path?: string;
}

export interface StorageSchema {
  storageProvider?: "localStorage";
  defaultValue?: any;
}

export interface Schema {
  [settingKey: string]: CookieSchema | StorageSchema;
}

export interface OptionalParams {
  host: string;
  authHost: string;
  apiVersion: number;
  storageProvider: StorageType;
  userSettingsSchema: Schema;
  cookieDomain: string;
}

export interface RequiredParams {
  uid: string;
  schema: Schema;
}

export declare type Params = RequiredParams & OptionalParams;

export interface UserInfo {
  details: {
    auid: string[];
    email: string[];
    photos: {
      max: string | null;
      medium: string | null;
      small: string | null;
    };
  };
  first_name: string;
  id: string;
  last_ip_address: string;
  last_login_at: string;
  last_login_method: string;
  last_name: string;
  name: string;
}
export interface User {
  email: string;
  id: string;
  settings: object;
}

interface Passengers {
  adults: number;
  children: number;
  infants: number;
}

declare enum TripClass {
  Economy = "Y",
  PremiumEconomy = "W",
  Business = "C",
  FirstClass = "F",
}

export interface SearchParams {
  currency: string;
  destinationCityIata: string;
  host: string;
  isOneWay: boolean;
  isPlacesRestored: boolean;
  locale: string;
  market: string;
  originCityIata: string;
  passengers: Passengers;
  searchHotels: number;
  segments: any;
  startSearch: boolean;
  tripClass: TripClass;
  tripType: string;
  trip_class: string;
  with_request: boolean;
  originName?: string;
  destinationName?: string;
  destinationCases?: {
    [key in string]: string;
  };
  originCases?: {
    [key in string]: string;
  };
}

interface Hotel {
  name: string;
  stars: number;
  board_title: string;
  region: {
    city: string;
  };
  meals?: string;
  room_type?: string;
}

interface Flight {
  is_train?: boolean;
  is_bus?: boolean;
  aircraft?: string;
  arrival: string;
  arrival_date: string;
  arrival_terminal?: string;
  arrival_time: string;
  arrival_timestamp: number;
  baggage?: string | false;
  delay: number;
  departure: string;
  departure_date: string;
  departure_time: string;
  departure_timestamp: number;
  departure_terminal?: string;
  duration: number;
  equipment?: string;
  fare?: string;
  fare_basis?: string;
  handbags?: string;
  booking_class?: string;
  trip_class?: string;
  local_arrival_timestamp: number;
  local_departure_timestamp: number;
  marketing_carrier?: string;
  train_number?: string;
  number: number | string;
  operated_by?: string;
  operating_carrier: string;
  rating?: number;
  seats?: number;
  technical_stops: any[] | null;
}

interface Segment {
  flight: Flight[];
}

interface Term {
  currency: string;
  flights_baggage:
    | Array<string>[]
    | {
        [key in string]: Array<string>;
      };
  flights_handbags:
    | Array<string>[]
    | {
        [key in string]: Array<string>;
      };
  is_charter?: boolean;
  price: number;
  unified_price: number;
  url: number;
  gate_id?: number | string;
}

interface XTerm extends Term {
  debugMultiplier?: number;
  debugProductivity?: number;
  fare_codes?: Array<string>[];
  fare_codes_key?: string;
  gate_id?: number | string;
}

export interface TicketData {
  hotel?: Hotel;
  rating?: number;
  segment: Segment[];
  is_charter?: boolean;
  is_mixed?: string[];
  segments_time: [number, number][];
  office?: string;
  is_direct: boolean;
  segments_airports: string[][];
  segment_durations: number[];
  terms: {
    [gateId in string | number]: Term;
  };
  xterms: {
    [gateId in string | number]: {
      [termCode in string | number]: XTerm;
    };
  };
  is_popular?: boolean;
  total_duration: number;
  max_stops: number;
  max_stop_duration?: number | null;
  min_stop_duration?: number | null;
  stops_airports: string[] | string[][];
  flight_weight: number;
  multiplier?: number;
  carriers: string[];
  validating_carrier: string;
  sign: string;
  trip_class?: "Y" | "C" | string;
  is_sapsan?: boolean;
  orig_gate_id: number;
  marketing_carrier?: string;
  seats?: number | null;
  ticket_rating?: number;
  rating_summary?: {
    good?: string[];
    bad?: string[];
  };
  recommend?: any;
  ticketUrl?: string;
}

export interface SearchHistoryItem {
  created_at: string;
  id: string;
  search_params: SearchParams;
  ticket: TicketData;
}

export declare type AvailableLoginMethods =
  | "vk"
  | "facebook"
  | "twitter"
  | "ok"
  | "google"
  | "mail_ru"
  | "yandex"
  | "wechat"
  | "line"
  | "apple";
