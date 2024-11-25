import { Routes, RouterOutlet } from '@angular/router';
import { SignUpComponent } from './sign-up/sign-up.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { NotFoundComponent } from './not-found/not-found.component';

export const routes: Routes = [
   {path:'', component:HomeComponent},
   {path:'login', component: LoginComponent},
   {path:'sign-up', component: SignUpComponent},
   {path:'**', component:HomeComponent}
];
