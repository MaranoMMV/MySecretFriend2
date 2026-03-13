import { Component } from '@angular/core';
import {MatTableModule} from '@angular/material/table';
import {Person} from '../Person';
import {RouterLink} from '@angular/router';
import {MatIconModule} from '@angular/material/icon';

const PEOPLE: Person[] = [
  {id: '209c5b0a-01ef-4438-8c0e-1ab0e08f23df', nome: 'Julia', email: 'julia@gmail.com', sobrenome: 'alves'},
  {id: 'ac44942e-abb1-430d-bb7b-f62ea702f318', nome: 'roberto', email: 'roberto@gmail.com', sobrenome: 'silva'},
  {id: '7b2b314e-9956-4726-af26-deacbce73532', nome: 'alex', email: 'alex@gmail.com', sobrenome: 'souza'},
  {id: 'ae4b4945-27f9-42dc-b084-8cf6eaa5f6e6', nome: 'samuel', email: 'samuel@gmail.com', sobrenome: 'oliveira'}
]

@Component({
  selector: 'app-list-component',
  imports: [
    MatTableModule,
    RouterLink,
    MatIconModule
  ],
  templateUrl: './list-component.html',
  styleUrl: './list-component.scss',
})
export class ListComponent {
  displayedColumns: string[] = ['id', 'nome', 'email', 'sobrenome', 'editar', 'apagar'];
  dataSource = PEOPLE;

}
