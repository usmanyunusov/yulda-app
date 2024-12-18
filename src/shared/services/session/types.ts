import { PersistedAccount } from "#/shared/services/persisted/schema";

export type SessionAccount = PersistedAccount;

export type SessionStateContext = {
  account: SessionAccount | undefined;
  hasSession: boolean;
};

export type SessionApiContext = {
  //   createAccount: (props: {
  //     service: string;
  //     email: string;
  //     password: string;
  //     handle: string;
  //     birthDate: Date;
  //     inviteCode?: string;
  //     verificationPhone?: string;
  //     verificationCode?: string;
  //   }) => Promise<void>;
  login: (props: { method: "vk" }) => Promise<void>;
  //   logoutCurrentAccount: (
  //     logContext: LogEvents["account:loggedOut"]["logContext"]
  //   ) => void;
  //   logoutEveryAccount: (
  //     logContext: LogEvents["account:loggedOut"]["logContext"]
  //   ) => void;
  //   resumeSession: (account: SessionAccount) => Promise<void>;
  //   removeAccount: (account: SessionAccount) => void;
};
