import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Tarea } from '../interface/tareainterface';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class TareaService {
http=inject(HttpClient)
  //constructor(private http2:HttpClient) { }
  //urlbase:string="http://localhost:3000/tareas" antes
  urlbase=environment.urlbase

   getTareas():Observable<Tarea[]>{
  return this.http.get<Tarea[]>(this.urlbase);
   }
   getTareaById(id:string |number):Observable<Tarea>{
    return this.http.get <Tarea>(`${this.urlbase}/${id}`);
   }
    postTareas(tarea:Tarea):Observable<Tarea>{
    return this.http.post<Tarea>(this.urlbase, tarea);
   }
    putTareas(tarea:Tarea,id:string | number):Observable<Tarea>{
    return this.http.put<Tarea>(`${this.urlbase}/${id}`, tarea);
   }
   
   deleteTareaById(id?:string | number):Observable<void>{
    return this.http.delete<void>(`${this.urlbase}/${id}`);
   }
  
}
