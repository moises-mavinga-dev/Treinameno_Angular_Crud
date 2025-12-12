import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatListModule} from '@angular/material/list';
import {MatIconModule} from '@angular/material/icon';
import { DestinoComponent } from './components/destinos/destino/destino.component';
import { DestinoFormComponent } from './components/destinos/destino.form/destino.form.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatSidenavModule,MatToolbarModule,MatListModule,MatIconModule,RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'expense-tracker';


}
