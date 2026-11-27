import { english } from './en';
import { persian } from './fa';

export const translations = { en: english, fa: persian };
export type Locale = keyof typeof translations;
