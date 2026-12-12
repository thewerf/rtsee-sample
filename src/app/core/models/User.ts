import { IRole } from './Role';
import { IApplication } from './Application';

export interface IUser {
  id: string;
  email: string;
  isDisabled: boolean | null;

  roleId: string | null;

  firstName: string | null;
  lastName: string | null;
  phoneNumber: string | null;
  password: string | null;
  role: IRole;
  applications: IApplication[];
}
