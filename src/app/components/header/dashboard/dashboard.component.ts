import { Component, inject } from '@angular/core';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `<h3>Welcome {{ userName }}</h3>`
})
export class DashboardComponent {

  private userService = inject(UserService);

  userName = this.userService.getUserName();
}
