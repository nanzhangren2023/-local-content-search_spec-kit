import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { SearchDialogComponent } from './features/search/search-dialog.component';
import { SearchResultListComponent } from './features/search/search-result-list.component';

@NgModule({
  declarations: [
    AppComponent,
    SearchDialogComponent,
    SearchResultListComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }