import { Component, NgModule } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel, NgModelGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login{
  email = '';
  password = '';
 constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    const userData = {
      username: this.email,
      password: this.password,
      expiresInMins: 30 // optional
    };

    this.http.post('https://dummyjson.com/user/login', userData).subscribe({
      next: (res: any) => {
        console.log('✅ Login Success:', res);

        // Save token to local storage
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res));

        alert('✅ Login Successful!');
        this.router.navigate(['/home']); // navigate to home
      },
      error: (err) => {
        console.error('❌ Login Failed:', err);
        alert('❌ Invalid credentials. Try username: emilys, password: emilyspass');
      }
    });
  }
}
