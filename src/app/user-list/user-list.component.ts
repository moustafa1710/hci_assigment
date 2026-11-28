import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { UsersService } from '../users.service';
import { User } from '../user.model';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnDestroy {
  public users: User[] = [];
  private subscription: Subscription;

  constructor(private usersService: UsersService) {
    this.subscription = this.usersService.users.subscribe((data: User[]) => {
      this.users = data;
    });
  }

  deleteUser(username: string): void {
    this.usersService.deleteUser(username);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
