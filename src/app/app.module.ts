import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PageNotFoundComponent } from './features/errorpages/page-not-found/page-not-found.component';
import { UnauthorizedComponent } from './features/errorpages/unauthorized/unauthorized.component';
import { LoaderComponent } from './features/shared/loader/loader.component';
import { ConfirmationPopupComponent } from './features/shared/confirmation-popup/confirmation-popup.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { FormsModule } from '@angular/forms';
import { ApiService } from 'src/Services/Api/api.service';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthService } from 'src/Services/Auth/auth.service';
import { AuthInterceptor } from 'src/core/Interceptors/auth.interceptor';
import { HomeComponent } from './pages/home/home.component';
import { NotesComponent } from './pages/notes/notes.component';
import { ArchiveComponent } from './pages/archive/archive.component';
import { TrashComponent } from './pages/trash/trash.component';
import { NotesCardComponent } from './pages/notes-card/notes-card.component';
import { CardBackgroundOptionsComponent } from './pages/card-background-options/card-background-options.component';

@NgModule({
  declarations: [
    AppComponent,
    PageNotFoundComponent,
    UnauthorizedComponent,
    LoaderComponent,
    ConfirmationPopupComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    HomeComponent,
    NotesComponent,
    ArchiveComponent,
    TrashComponent,
    NotesCardComponent,
    CardBackgroundOptionsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,

  ],
  providers: [
    ApiService,
    AuthService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
