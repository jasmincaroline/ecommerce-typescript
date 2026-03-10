export enum UserRole {
  ADMIN = "ADMIN",
  CUSTOMER = "CUSTOMER"
}

export class User {
  constructor(
    public id: number,
    public username: string,
    public email: string,
    public role: UserRole
  ) {}
}
