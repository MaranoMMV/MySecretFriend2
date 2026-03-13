import { Component } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import {ListComponent} from '../list-component/list-component';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {FormPersonComponent} from '../form-person.component/form-person.component';
import {FormWishComponent} from '../form-wish.component/form-wish.component';

@Component({
  selector: 'app-home.component',
  standalone: true,
  imports: [MatTabsModule, MatIconModule, MatButtonModule, ListComponent, FormPersonComponent, FormWishComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {}
