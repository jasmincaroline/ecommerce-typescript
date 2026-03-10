export declare enum UserRole {
    ADMIN = "ADMIN",
    CUSTOMER = "CUSTOMER"
}
export declare class User {
    id: number;
    username: string;
    email: string;
    role: UserRole;
    constructor(id: number, username: string, email: string, role: UserRole);
}
//# sourceMappingURL=User.d.ts.map