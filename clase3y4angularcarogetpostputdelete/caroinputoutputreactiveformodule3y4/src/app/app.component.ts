import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TareaPagenComponent } from './tarea/pages/tarea-pagen/tarea-pagen.component';
import { PadreComponent } from "./input/padre/padre.component";
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, TareaPagenComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'caroinputoutputformodule2';
}
