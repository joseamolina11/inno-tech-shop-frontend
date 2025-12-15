import { Product } from "./product.interface";

export interface ProductsResponse {
    count:    number;
    pages:    number;
    products: Product[];
}




export enum Email {
    Test1GoogleCOM = "test1@google.com",
}

export enum FullName {
    TestOne = "Test One",
}

export enum Role {
    Admin = "admin",
}
