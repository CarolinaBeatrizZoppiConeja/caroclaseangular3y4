import { Component, inject, OnInit } from '@angular/core';
import { Tarea } from '../../interface/tareainterface';
import { AddTareaComponent } from "../add-tarea/add-tarea.component";
import { TareaService } from '../../service/tarea.service';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-tarea',
  imports: [AddTareaComponent,RouterModule],
  templateUrl: './list-tarea.component.html',
  styleUrl: './list-tarea.component.css'
})
export class ListTareaComponent implements OnInit{

  tareaservice=inject(TareaService)
  router=inject(Router)
//ts=inject(this.tareaservice)
  ngOnInit(): void {
    this.listarTareas();
    //throw new Error('metodo no implementado');
  }
listaTarea:Tarea[]=[
  {id:'1',nombre:'hacer el tp1'},
  {id:'2',nombre:'hacer el tp2'},
  {id:'3',nombre:'hacer el tp3'},
];

recibirTareaHijo(tarea:any){
 // console.log('primer');
 this.listaTarea.push({...tarea});
}
listarTareas(){
  this.tareaservice.getTareas().subscribe({
    next:(tareas:Tarea[])=>{
      this.listaTarea=tareas},
      error:(e:Error)=>{
        //console.log(e.message);
        alert(e.message);
    }
  })
}
delete(id?:string | number){
this.tareaservice.deleteTareaById(id).subscribe(
  {
    next:()=>{
      //console.log('eliminado');
      alert('ya está eliminado');
    },
    error:(e:Error)=>{
      //console.log('eliminar');
      alert(e.message);
      }
  }
)
}
n(){
  this.router.navigateByUrl('app-update-tarea')
}
}
