import { Component } from '@angular/core';
import {Person} from '../Person';
import {MatTableModule} from '@angular/material/table';
import {MatFormFieldModule} from '@angular/material/form-field';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import {MatSnackBar} from '@angular/material/snack-bar';
import {ActivatedRoute, Params, Router} from '@angular/router';
import {Observable} from 'rxjs';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';

const PEOPLE: Person[] = [
  {id: '209c5b0a-01ef-4438-8c0e-1ab0e08f23df', nome: 'Julia', email: 'julia@gmail.com', sobrenome: 'alves'},
  {id: 'ac44942e-abb1-430d-bb7b-f62ea702f318', nome: 'roberto', email: 'roberto@gmail.com', sobrenome: 'silva'},
  {id: '7b2b314e-9956-4726-af26-deacbce73532', nome: 'alex', email: 'alex@gmail.com', sobrenome: 'souza'},
  {id: 'ae4b4945-27f9-42dc-b084-8cf6eaa5f6e6', nome: 'samuel', email: 'samuel@gmail.com', sobrenome: 'oliveira'}
]

@Component({
  selector: 'app-form-person',
  standalone: true,
  imports: [MatFormFieldModule, FormsModule, MatInputModule, ReactiveFormsModule, MatIconModule, MatButtonModule],
  templateUrl: './form-person.component.html',
  styleUrl: './form-person.component.scss',
})
export class FormPersonComponent {

  formulario!: FormGroup;
  id?: number;
  person?: Person;
  people: Person[] = []


  constructor(
    private fb: FormBuilder,
    // private departamentoService: DepartamentoService,
    private snackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.montarFormulario();
    // this.buscarOpcoesDeDepartamento();

    let params: Observable<Params> = this.activatedRoute.params;
    params.subscribe(urlParams => {
      this.id = urlParams['id'];

      // if (this.id) {
      //   this.departamentoService.procurarPorId(this.id).subscribe(
      //     response => {
      //       this.departamento = response;
      //       this.formulario.get('id')?.setValue(this.departamento?.id);
      //       this.formulario.patchValue(this.departamento); // Inicializa os valores do formulário
      //     }
      //   );
      // }
    });
  }

  montarFormulario() {
    this.formulario = this.fb.group({
      id: ['', Validators.required],
      nome: ['', Validators.required],
      sobrenome: ['', Validators.required],
      email: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.id) {
      const formValues = this.formulario.value;
      const person: Person = new Person(
        formValues.id,
        formValues.nome,
        formValues.sobrenome,
        formValues.email,
      );
      (person);
      // this.departamentoService.atualizar(departamento)
      //   .subscribe(response => {
      //     this.openSnackBar("Vendedor Editado com sucesso!!", "fechar");
      //     this.router.navigate(['sistema/departamento']);
      //   });
    } else {
      const formValues = this.formulario.value;
      const person: Person = new Person(
        formValues.id,
        formValues.nome,
        formValues.sobrenome,
        formValues.email,
      );
      (person);
      //
      // if(id){
      //   this.departamentoService.save(id, departamento).subscribe(resposta => {
      //     let lista: Departamento[] = [...this.departamentos, resposta];
      //     this.departamentos = lista;
      //     this.openSnackBar("Vendedor Criado com sucesso!!", "fechar");
      //     this.router.navigate(['sistema/departamento']);
      //   });
      // }

    }
  }

  voltarListagem() {
    this.router.navigate(['sistema/departamento']);
  }

  openSnackBar(message: string, action: string) {
    this.snackBar.open(message, action);
  }

}
