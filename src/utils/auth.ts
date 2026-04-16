import { users } from '../data/users';

export function authenticate(username: string, password: string): boolean {
  return users.some(user => user.username === username && user.password === password);
}