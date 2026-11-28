import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from './user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  users = new BehaviorSubject<User[]>([]);

  addUser(user: User): boolean {
    const current: User[] = this.users.value;
    const exists: boolean = current.some(u => u.username === user.username);
    if (exists) {
      return false;
    }
    this.users.next([...current, user]);
    return true;
  }

  deleteUser(username: string): void {
    const current: User[] = this.users.value;
    this.users.next(current.filter(u => u.username !== username));
  }
}
