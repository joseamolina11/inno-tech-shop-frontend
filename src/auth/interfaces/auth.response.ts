import { User } from "@/interfaces/user.interface";


// Login, register, chechstatus

export interface AuthResponse {
    user: User;
    token: string;
}

