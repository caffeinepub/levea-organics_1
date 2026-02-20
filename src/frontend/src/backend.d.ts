import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ShoppingCart = Array<CartItem>;
export interface NewsletterSubscription {
    email: string;
    timestamp: bigint;
}
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
}
export interface CartTotals {
    tax: number;
    total: number;
    deliveryFee: number;
    subtotal: number;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
    price: number;
}
export interface UserProfile {
    name: string;
    email: string;
}
export interface Product {
    id: bigint;
    name: string;
    description: string;
    isFeatured: boolean;
    category: string;
    image: string;
    price: number;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addToCart(productId: bigint, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    calculateCartTotals(): Promise<CartTotals>;
    clearCart(): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<ShoppingCart>;
    getContactSubmissions(): Promise<Array<ContactSubmission>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewsletterSubscriptions(): Promise<Array<NewsletterSubscription>>;
    getProduct(productId: bigint): Promise<Product | null>;
    getProducts(): Promise<Array<Product>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitContactForm(name: string, email: string, message: string): Promise<void>;
    subscribeToNewsletter(email: string): Promise<void>;
}
