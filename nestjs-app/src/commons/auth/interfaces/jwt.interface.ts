export interface IJwtUser {
  id: number;
  token: string;
}

export interface IUserOnRequest<T> {
  user: IJwtUser;
  __user: T;
}
