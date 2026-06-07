import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PasssengerDashboardComponent } from './shared/component/passsenger-dashboard/passsenger-dashboard.component';
import { PasssengerCardComponent } from './shared/component/passsenger-card/passsenger-card.component';
import { PasssengerCountComponent } from './shared/component/passsenger-count/passsenger-count.component';
import { GetConfirmComponent } from './shared/component/getconfirmation/getconfirmation.component';

import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatDividerModule } from '@angular/material/divider';
@NgModule({
  declarations: [
    AppComponent,
   PasssengerDashboardComponent,
   PasssengerCardComponent ,
    PasssengerCountComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    MatDividerModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
