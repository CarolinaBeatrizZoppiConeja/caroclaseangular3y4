import { Routes } from '@angular/router';
import { TareaPagenComponent } from './tarea/pages/tarea-pagen/tarea-pagen.component';
import { PadreComponent } from './input/padre/padre.component';
import { InicioPageComponent } from './pages/inicio-page/inicio-page.component';
import { HomepageComponent } from './pages/homepage/homepage.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { NadaComponent } from './pages/nada/nada.component';
import { UpdateTareaComponent } from './tarea/components/update-tarea/update-tarea.component';
import { UpdateTareaPageComponent } from './tarea/pages/update-tarea-page/update-tarea-page.component';

export const routes: Routes = [
    {
        path:'inicio',
        component:InicioPageComponent
    },
    {
        path:'tareas',
        component:HomepageComponent
    },
    {
        path:'',
        component:NadaComponent
    },
   {
    path:'**',
    redirectTo:'' ,
    pathMatch:'full'
 },
 {
 path:'update-tarea/:id',
 component:UpdateTareaComponent
}
];
