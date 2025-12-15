import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PersonListComponent } from './components/list/list';
import { Details } from './components/details/details';
import { AddPerson } from './components/add-person/add-person';
import { NotFoundComponent } from './components/not-found/not-found';

const routes: Routes = [
  { path: '', component: PersonListComponent },
  { path: 'list', component: PersonListComponent }, // dodany czytelny alias do listy, aby działo router.navigate(['/list'])
  { path: 'details/:id', component: Details },
  { path: 'add', component: AddPerson },
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
