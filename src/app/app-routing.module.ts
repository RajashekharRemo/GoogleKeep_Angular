import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PageNotFoundComponent } from './features/errorpages/page-not-found/page-not-found.component';
import { RegisterComponent } from './auth/register/register.component';
import { LoginComponent } from './auth/login/login.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { HomeComponent } from './pages/home/home.component';
import { NotesComponent } from './pages/notes/notes.component';
import { ArchiveComponent } from './pages/archive/archive.component';
import { TrashComponent } from './pages/trash/trash.component';
import { AuthGuard } from 'src/core/guards/auth.guard';

const routes: Routes = [
  // {
  //     path: 'register',
  //     loadComponent: async () =>
  //     (await import('./features/auth/register/register.component'))
  //         .RegisterComponent
  // }

  { path: "", component: LoginComponent },
  {
    path: "home",
    component: HomeComponent,
    children: [
      {
        path: 'notes',
        redirectTo: '',
      },
      {
        path: '',
        component: NotesComponent,
        canActivate: [AuthGuard]// protected route
      },
      {
        path: 'archive',
        component: ArchiveComponent,
        canActivate: [AuthGuard]
      },
      {
        path: 'trash',
        component: TrashComponent,
        canActivate: [AuthGuard]
      },
    ]
  },
  { path: "register", component: RegisterComponent },
  { path: "forgot-password", component: ForgotPasswordComponent },

  { path: "not-found", component: PageNotFoundComponent },
  {
    path: '**',
    redirectTo: 'not-found'//wildcard route
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
