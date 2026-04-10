export interface Service {
    id: number;
    title: string;
    description: string;
    price: number;
}

export interface ContactFormData {
    name: string;
    email: string;
    message: string;
}

export interface ApiResponse {
    success: boolean;
    message: string;
}