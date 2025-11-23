import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {environment} from "../../../environments/environment";
import {LoginResponseType} from "../../../types/login-response.type";
import {Observable, Subject, tap} from "rxjs";
import {UserInfoType} from "../../../types/user-info.type";
import {LogoutResponseType} from "../../../types/logout-response.type";
import {SignupResponseType} from "../../../types/signup-response.type";
import {RefreshResponseType} from "../../../types/refresh-response.type";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    public accessTokenKey: string = 'accessToken'
    private refreshTokenKey: string = 'refreshToken'
    private userInfoKey: string = 'userInfo'

    public isLogged$: Subject<boolean> = new Subject<boolean>()
    private _isLogged = false
    get isLogged(): boolean {
        return this._isLogged
    }

    constructor(private http: HttpClient) {
        this._isLogged = !!localStorage.getItem(this.accessTokenKey)
    }

    login(email: string, password: string): Observable<LoginResponseType> {
        return this.http.post<LoginResponseType>(environment.apiHost + 'login', {email, password}).pipe(tap((result: LoginResponseType) => {
            if (result.fullName && result.userId && result.accessToken && result.refreshToken) {
                this.setUserInfo({
                    fullName: result.fullName,
                    userId: result.userId,
                })
                this.setTokens(result.accessToken, result.refreshToken)
            }
        }))
    }

    signup(name: string, lastName: string, email: string, password: string): Observable<SignupResponseType> {
        return this.http.post<SignupResponseType>(environment.apiHost + 'signup', {name, lastName, email, password})
    }

    logout(): Observable<LogoutResponseType> {
        const refreshToken: string | null = localStorage.getItem(this.refreshTokenKey)
        return this.http.post<LogoutResponseType>(environment.apiHost + 'logout', {refreshToken: refreshToken})
    }

    public setTokens(accessToken: string, refreshToken: string): void {
        localStorage.setItem(this.accessTokenKey, accessToken)
        localStorage.setItem(this.refreshTokenKey, refreshToken)
        this._isLogged = true
        this.isLogged$.next(true)
    }

    removeTokens(): void {
        localStorage.removeItem(this.accessTokenKey)
        localStorage.removeItem(this.refreshTokenKey)
        this._isLogged = false
        this.isLogged$.next(false)
    }

    removeUserInfo(): void {
        localStorage.removeItem(this.userInfoKey)
    }

    public setUserInfo(info: UserInfoType): void {
        localStorage.setItem(this.userInfoKey, JSON.stringify(info))
    }

    public getUserInfo(): UserInfoType | null {
        const userInfo: string | null = localStorage.getItem(this.userInfoKey)
        if (userInfo) {
            return JSON.parse(userInfo)
        }
        return null
    }

    getTokens(): {accessToken: string | null, refreshToken: string | null} {
        return {
            accessToken: localStorage.getItem(this.accessTokenKey),
            refreshToken: localStorage.getItem(this.refreshTokenKey)
        }
    }

    refresh(): Observable<RefreshResponseType> {
        const refreshToken: string | null = localStorage.getItem(this.refreshTokenKey)
        return this.http.post<RefreshResponseType>(environment.apiHost + 'refresh', {refreshToken})
    }
}
