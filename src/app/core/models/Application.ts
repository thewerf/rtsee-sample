import { IUser } from './User';
import { ICredentials } from './Credentials';
import { IRTSeePaymentsConfiguration } from '@rtsee/common';

export interface IApplication {
  id: string;
  name: string | null;
  url: string | null;
  ownerId: string | null;
  owner: IUser;
  credentials: ICredentials[];
  paymentsConfig?: IRTSeePaymentsConfiguration;
}
