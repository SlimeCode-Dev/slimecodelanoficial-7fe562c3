// School credentials have no app-owned length policy; Cloud Auth still applies its settings.
export const schoolCredentialProvided = (value: string): boolean => value.length > 0;

export const creationPasswordAllowed = (password: string, role: string): boolean =>
  ['vendedor', 'cliente'].includes(role) ? password.length >= 6 : schoolCredentialProvided(password);

export const SCHOOL_EMAIL_CONFIRMED = true;