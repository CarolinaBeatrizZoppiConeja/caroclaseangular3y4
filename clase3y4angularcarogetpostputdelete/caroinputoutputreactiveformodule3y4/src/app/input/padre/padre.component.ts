import { Component, input } from '@angular/core';
import { HijoComponent } from '../hijo/hijo.component';

@Component({
  selector: 'app-padre',
  imports: [HijoComponent],
  templateUrl: './padre.component.html',
  styleUrl: './padre.component.css'
})
export class PadreComponent {
 mensajePadre:string='';
 escribirMensaje(event:any){
  this.mensajePadre=event.target.value;
 }
}
