import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'app-signup',
    templateUrl: './signup.component.html',
    styleUrls: ['./signup.component.scss']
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

    constructor() {
    }

    ngOnInit(): void {
    }

}
