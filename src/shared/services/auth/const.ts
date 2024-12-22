export enum UserTokensKeys {
  ACCESS = 'access_token',
  REFRESH = 'refresh_token',
}

export enum AuthRequsetStatus {
  Idle = 'Idle',
  Pending = 'Pending',
  Success = 'Success',
  Failure = 'Failure',
}

export enum AuthStatus {
  Authorized = 'Authorized',
  Unauthorized = 'Unauthorized',
  Unknown = 'Unknown',
}
