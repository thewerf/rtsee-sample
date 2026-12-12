import { IUser } from './User';

export interface IRole {
  id: string;
  name: string;
  rolePermissions: any[];
  accounts: IUser[];
}
