import { Routes } from '@angular/router';
import { MatGridListModule } from '@angular/material/grid-list';
import { DestinoComponent } from './components/destinos/destino/destino.component';
import { DestinoFormComponent } from './components/destinos/destino.form/destino.form.component';
import { PacoteComponent } from './components/pacotes/pacote.component';
import { PacoteFormDialogComponent } from './components/pacotes/pacote.form/pacote.form.dialog.component';


export const routes: Routes = [

    
    
    {path:'destino',component:DestinoComponent},
    {path:'destino-form',component:DestinoFormComponent},
    {path:'pacote-table',component:PacoteComponent},
    {path:'pacote-form',component:PacoteFormDialogComponent},
    

    
    
];
