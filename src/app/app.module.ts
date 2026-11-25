import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { WeddingService } from './services/wedding.service';
import { CountdownComponent } from './components/countdown/countdown.component';
import { ReceptionComponent } from './components/reception/reception.component';
import { HomeComponent } from './home/home.component';
import { WeddingInvitationComponent } from './components/wedding-invitation/wedding-invitation.component';

@NgModule({
  declarations: [
    AppComponent,
    CountdownComponent,
    ReceptionComponent,
    HomeComponent,
    WeddingInvitationComponent
  ],
  imports: [
    CommonModule,
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    WeddingService
  ],
  bootstrap: [
    AppComponent
  ]
})
export class AppModule {}
