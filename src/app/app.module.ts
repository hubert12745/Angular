import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app';
import { AppRoutingModule } from './app-routing.module';

import { List } from './components/list/list';
import { Details } from './components/details/details';
import { AddPerson } from './components/add-person/add-person';
import { NotFoundComponent } from './components/not-found/not-found';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    List,
    Details,
    AddPerson,
    NotFoundComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
