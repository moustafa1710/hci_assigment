import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsersService } from '../users.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html'
})
export class RegisterComponent implements OnInit {
  public formdata!: FormGroup;
  public errorMessage: string = '';

  constructor(private fb: FormBuilder, private usersService: UsersService) {}

  ngOnInit(): void {
    this.formdata = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.formdata.invalid) {
      return;
    }
    const username: string = this.formdata.value.username;
    const password: string = this.formdata.value.password;
    const success: boolean = this.usersService.addUser({ username, password });
    if (!success) {
      this.errorMessage = 'Username already exists.';
    } else {
      this.errorMessage = '';
      this.formdata.reset();
    }
  }
}
