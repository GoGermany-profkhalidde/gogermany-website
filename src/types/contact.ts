export interface ContactSettings {
  name: string;
  phone: string;
  email: string;
  whatsapp: string;
  telegram: string;
  instagram: string;
  updatedAt?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof Omit<ContactSettings, 'updatedAt'>, string>>;
}

export type ContactSyncSource = 'default' | 'local' | 'cloud';
