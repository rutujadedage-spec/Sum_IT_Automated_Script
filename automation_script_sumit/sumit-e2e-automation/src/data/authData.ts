import { UserCredentials } from '../types/auth.types';

export const INVALID_CREDENTIALS: UserCredentials = {
  email: 'invalid-user@example.com',
  password: 'WrongPassword123!',
};
