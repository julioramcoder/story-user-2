import type { User } from '../interfaces/User';
import { users } from '../data/users';

export class UserStore {
  private users = users;

  list(): User[] {
    console.log('GET /users');
    return [...this.users];
  }

  findByName(name: string): User | undefined {
    console.log('GET /users?name=' + name);
    return this.users.find(u => u.name === name);
  }

  create(user: User): void {
    user.role = 'user';
    user.createdAt = Date.now();
    console.log('POST /users');
    this.users.push(user);
  }

  update(name: string, data: Partial<User>): void {
    console.log('PATCH /users?name=' + name);
    const user = this.users.find(u => u.name === name);
    if (user) {
      Object.assign(user, data);
    }
  }

  remove(name: string): void {
    console.log('DELETE /users?name=' + name);
    const index = this.users.findIndex(u => u.name === name);
    if (index !== -1) {
      this.users.splice(index, 1);
    }
  }
}

// Ejemplo de uso:
// const store = new UserStore();
// store.create({ username: 'newuser', password: 'pass', name: 'New User' });
// console.log(store.list());