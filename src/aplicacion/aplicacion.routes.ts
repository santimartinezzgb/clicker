import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio';
import { MenuComponent } from './menu/menu';
import { JuegoComponent } from './juego/juego';
import { ClasificacionComponent } from './clasificacion/clasificacion';

export const routes: Routes = [
    { path: '', component: InicioComponent },
    { path: 'menu', component: MenuComponent },
    { path: 'juego', component: JuegoComponent },
    { path: 'clasificacion', component: ClasificacionComponent }
];
