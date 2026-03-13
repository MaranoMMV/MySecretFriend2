import { Routes } from '@angular/router';
import {MenuBarComponent} from './menu/menu-bar.component/menu-bar.component';
import {HomeComponent} from './home/home.component/home.component';

export const routes: Routes = [
  {
    path: '', component: MenuBarComponent, children: [
      {
        path: '', component: HomeComponent
      }
    ]
  },
];
