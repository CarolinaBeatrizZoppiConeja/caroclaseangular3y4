import { Component, EventEmitter, inject, Output } from '@angular/core';
import { Tarea } from '../../interface/tareainterface';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TareaService } from '../../service/tarea.service';

@Component({
  selector: 'app-add-tarea',
  imports: [ReactiveFormsModule],
  templateUrl: './add-tarea.component.html',
  styleUrl: './add-tarea.component.css'
})
export class AddTareaComponent {
  @Output() 
  emitirTarea:EventEmitter<Tarea>=new EventEmitter(); 
//tarea:Tarea={
  //id:0,
  //nombre:''
//}
fb=inject(FormBuilder) 
tareaservice=inject(TareaService) 

formulario=this.fb.nonNullable.group(
  {
    // id:[0,[Validators.required]],
    nombre:['',[Validators.required, Validators.minLength(3)]]
  }
)

addTarea(){
  if(this.formulario.invalid)return;
  const tarea=this.formulario.getRawValue()
  // otra manera const v:(¡string?)=this.formulario.controls['tarea'].value
  //const v=this.formulario.controls['tarea].value
  this.emitirTarea.emit(tarea);
  this.addTareaDB(tarea)
}
addTareaDB(tarea:Tarea){
  this.tareaservice.postTareas(tarea).subscribe(
    {
      next:(tarea:Tarea)=>{
        console.log(tarea);
        alert('tarea guardada,')
      },
      error:(e:Error)=>{
        console.log(e.message);
        alert(e.message)
    }
  }
  )
}
} 
