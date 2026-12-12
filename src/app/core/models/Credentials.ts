import { IApplication } from './Application';

export interface ICredentials {
  id: string;
  name?: string;
  apiKey: string;
  apiSecret: string;
  applicationId?: string | null;
  application?: IApplication;
}
