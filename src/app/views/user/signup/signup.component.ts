import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";
import {LoginResponseType} from "../../../../types/login-response.type";
import {HttpErrorResponse} from "@angular/common/http";
import {AuthService} from "../../../core/auth/auth.service";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";
import {SignupResponseType} from "../../../../types/signup-response.type";
import {LoginComponent} from "../login/login.component";

@Component({
    selector: 'app-signup',
    templateUrl: './signup.component.html',
    styleUrls: ['./signup.component.scss'],
    providers: [LoginComponent],
})
export class SignupComponent implements OnInit {

    signupForm = new FormGroup({
        email: new FormControl('', [Validators.email, Validators.required]),
        password: new FormControl('', [Validators.pattern(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/), Validators.required]),
        name: new FormControl('', [Validators.pattern(/^[А-ЯЁA-Z][а-яёa-z]+\s*$/), Validators.required]),
        lastName: new FormControl('', [Validators.pattern(/^[А-ЯЁA-Z][а-яёa-z]+\s*$/), Validators.required]),
        agree: new FormControl(false, Validators.required),
    })

    get email() {return this.signupForm.get('email')}
    get password() {return this.signupForm.get('password')}
    get name() {return this.signupForm.get('name')}
    get lastName() {return this.signupForm.get('lastName')}

    constructor(
        private authService: AuthService,
        private _snackBar: MatSnackBar,
        private loginComponent: LoginComponent,
        ) {
    }

    ngOnInit(): void {
    }

    signup() {
        if (this.signupForm.invalid || !this.email?.value || !this.password?.value || !this.name?.value || !this.lastName?.value) {
            return
        }

        this.authService.signup(this.name.value, this.lastName.value, this.email.value, this.password.value).subscribe({
            next: (result: SignupResponseType) => {
                if (result.error || !result.user) {
                    this._snackBar.open('Ошибка регистрации', 'Закрыть')
                    throw new Error(result.message ? result.message: 'Error with data on signup')
                }

                this.loginComponent._login(this.email?.value!, this.password?.value!)
            },
            error: (error: HttpErrorResponse) => {
                this._snackBar.open('Ошибка регистрации', 'Закрыть')
                throw new Error(error.error.message)
            }
        })
    }
}
