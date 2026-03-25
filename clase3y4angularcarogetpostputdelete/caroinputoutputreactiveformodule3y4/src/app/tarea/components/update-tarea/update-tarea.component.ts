import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { TareaService } from '../../service/tarea.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Tarea } from '../../interface/tareainterface';

@Component({
  selector: 'app-update-tarea',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './update-tarea.component.html',
  styleUrl: './update-tarea.component.css'
})
export class UpdateTareaComponent implements OnInit {
  ngOnInit(): void {
    this.activatedrouter.paramMap.subscribe({
      next: (param) => {
       // console.log(param.get('id'))
        this.id = param.get('id')
        this.getTareaById(this.id!)
      },
      error: (e: Error) => {
       // console.log(e.message);
        alert(e.message)
      }
    })
  }
  id: string | null = null;

  fb = inject(FormBuilder)
  tareaservise = inject(TareaService)
  activatedrouter = inject(ActivatedRoute)
  router = inject(Router)
  formulario = this.fb.nonNullable.group({
    // id: ['', [Validators.required]],
    nombre: ['', [Validators.required]]

  });
  getTareaById(id?: string | number) {
    this.tareaservise.getTareaById(id!).subscribe({
      next: (tarea: Tarea) => {
        this.formulario.patchValue(tarea);
      },
      error: (e: Error) => {
        console.log('error gettareabyid ......');
        alert(e.message)
      }
    }
    )
  }

  update() {
    if (this.formulario.invalid) return;
    const tarea = this.formulario.getRawValue()
    this.tareaservise.putTareas(tarea, this.id!).subscribe({
      next: () => {
        alert('actualizado...');
        this.router.navigateByUrl('input')
      },
      error: () => {
        console.log('error...');
      }
    })
  }
}
