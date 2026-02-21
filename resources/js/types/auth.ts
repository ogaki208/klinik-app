export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};

export interface Links{
    url: string;
    label: string;
    active: boolean;
}

export interface Meta{
    current_page: number;
    from: number;
    last_page: number;
    links: Links[];
    path: string;
    per_page: number;
    to: number;
    total: number;
}

export interface Pasien{
    id: number;
    nomor_pasien: string;
    nama_lengkap: string;
    alamat: string;
    nomor_telepon: string;
    jenis_kelamin: 'Laki-laki' | 'Perempuan';
    tanggal_lahir: string;
    golongan_darah: 'A' | 'B' | 'AB' | 'O';
    pekerjaan: string;
    nomor_ktp: string;
    usia: string;
    
}   
