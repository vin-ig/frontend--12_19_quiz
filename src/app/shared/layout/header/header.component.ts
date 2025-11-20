import {Component, OnInit} from '@angular/core';
import {AuthService} from "../../../core/auth/auth.service";
import {UserInfoType} from "../../../../types/user-info.type";
import {LogoutResponseType} from "../../../../types/logout-response.type";
import {HttpErrorResponse} from "@angular/common/http";
import {Router} from "@angular/router";
import {MatSnackBar} from "@angular/material/snack-bar";

@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
    userInfo: UserInfoType | null = null

    constructor(
        private authService: AuthService,
        private router: Router,
        private _snackBar: MatSnackBar,
        ) {
        if (authService.isLogged) {
            this.userInfo = this.authService.getUserInfo()
        }
    }

    ngOnInit(): void {
        this.authService.isLogged$.subscribe(isLoggedIn => {
            this.userInfo = isLoggedIn ? this.authService.getUserInfo() : null
        })
    }

    logout(): void {
        this.authService.logout().subscribe({
            next: (resp: LogoutResponseType) => {
                if (resp && !resp.error) {
                    this.authService.removeTokens()
                    this.authService.removeUserInfo()
                    this._snackBar.open('Вы вышли из системы', 'Закрыть')
                    this.router.navigate(['/'])
                } else {
                    this._snackBar.open('Ошибка при выходе из системы', 'Закрыть')
                }
            },
            error: (err: HttpErrorResponse) => {
                this._snackBar.open('Ошибка при выходе из системы', 'Закрыть')
            }
        })
    }
}
