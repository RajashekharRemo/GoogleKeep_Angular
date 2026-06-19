import { Injectable } from '@angular/core';
import {
    HttpEvent,
    HttpInterceptor,
    HttpHandler,
    HttpRequest,
    HttpErrorResponse
} from '@angular/common/http';

import { Observable, throwError, from } from 'rxjs';
import { catchError, switchMap } from 'rxjs/operators';
import { AuthService } from 'src/Services/Auth/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

    constructor(private readonly authService: AuthService) { }

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

        const auth = this.authService.getAuthState();
        debugger
        let clonedRequest = req;

        if (auth?.accessToken) {
            clonedRequest = req.clone({
                setHeaders: {
                    Authorization: `Bearer ${auth.accessToken}`
                }
            });
        }

        return next.handle(clonedRequest).pipe(

            catchError((error: HttpErrorResponse) => {

                if (error.status === 401) {

                    // 🔥 Convert Promise → Observable
                    return from(this.authService.refreshTokenAsync()).pipe(

                        switchMap((newToken: string) => {

                            const retryRequest = req.clone({
                                setHeaders: {
                                    Authorization: `Bearer ${newToken}`
                                }
                            });

                            return next.handle(retryRequest);
                        })
                    );
                }

                return throwError(() => error);
            })
        );
    }
}