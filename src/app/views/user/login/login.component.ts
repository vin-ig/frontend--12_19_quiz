import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../../../core/auth/auth.service";
import {HttpErrorResponse} from "@angular/common/http";
import {LoginResponseType} from "../../../../types/login-response.type";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

    loginForm = new FormGroup({
        email: new FormControl('', [Validators.email, Validators.required]),
        password: new FormControl('', [Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/), Validators.required]),
    })

    get email() {
        return this.loginForm.get('email')
    }

    get password() {
        return this.loginForm.get('password')
    }

    constructor(
        private authService: AuthService,
        private router: Router,
        private _snackBar: MatSnackBar,
    ) {
    }

    ngOnInit(): void {
    }

    login(): void {
        if (this.loginForm.invalid || !this.email?.value || !this.password?.value) {
            return
        }

        this._login(this.email.value, this.password.value)
    }

    _login(email: string, password: string): void {
        // В оригинале этой функции нет, а идет дублирование кода в signup()
        this.authService.login(email, password).subscribe({
            next: (result: LoginResponseType) => {
                if (result.error || !result.accessToken || !result.refreshToken || !result.fullName || !result.userId) {
                    this._snackBar.open('Ошибка авторизации', 'Закрыть')
                    throw new Error(result.message ? result.message : 'Error with data on login')
                }
                // this.authService.setUserInfo({
                //     fullName: result.fullName,
                //     userId: result.userId,
                //     email: this.email!.value!,
                // })
                // this.authService.setTokens(result.accessToken, result.refreshToken)
                this.router.navigate(['/choice'])
            },
            error: (error: HttpErrorResponse) => {
                this._snackBar.open('Ошибка авторизации', 'Закрыть')
                throw new Error(error.error.message)
            }
        })
    }
}
