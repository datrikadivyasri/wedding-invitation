import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { WeddingInvitationComponent } from './components/wedding-invitation/wedding-invitation.component';
import { ReceptionComponent } from './components/reception/reception.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'datrikas-wedding-invitation', component: WeddingInvitationComponent },
  { path: 'wedding', component: WeddingInvitationComponent },
  { path: 'reception', component: ReceptionComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
