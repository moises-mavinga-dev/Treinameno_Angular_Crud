import { Component, effect, inject, ViewChild } from '@angular/core';
import { DestinoService } from '../../../services/destino.service';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Destino } from '../../../models/destino.model';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { DestinoComponent } from '../destino/destino.component';
import { MatCellDef, MatHeaderCell, MatHeaderRow, MatRowDef, MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink, RouterModule } from '@angular/router';
import { MatCard, MatCardModule } from '@angular/material/card';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-destino.form',
  imports: [MatIconModule,MatTableModule,MatButtonModule,MatDialogModule,MatCardModule,MatPaginatorModule],
  templateUrl: './destino.form.component.html',
  styleUrl: './destino.form.component.css'
})
export class DestinoFormComponent {
title = 'Tabela de Destinos';
displayedColumns: string[] = ["nomeCidade", "pais", "descricao", "imagem", "actions"];
dataSource: Destino[] = [];
destinoService = inject(DestinoService);
dialog = inject(MatDialog);
/*totalItems:number=0;*/
/*pagesize:number=10;*/


ngOnInit() {
  this.loadDestinos();
}  
loadDestinos() {
  this.destinoService.getAll().subscribe((destino: Destino[]) => {
    this.dataSource = destino;
  });
}

onAdd() {
  const dialogRef = this.dialog.open(DestinoComponent, { width: '300px', maxWidth: '50vw' });
  dialogRef.afterClosed().subscribe((createdDestino: Destino) => {
   if (createdDestino) {
    this.loadDestinos(); // Recarrega todos os menus do backend
   }
  });
}
onEdit(destino: Destino) {
  const dialogRef = this.dialog.open(DestinoComponent, { width: '300px', 
maxWidth: '50vw', data: destino });
  dialogRef.afterClosed().subscribe((updatedDestino: Destino) => {
    if (updatedDestino) {
     this.loadDestinos(); // Recarrega todos os menus do backend
    }
  });
}
onDelete(destino: Destino) {
  if (confirm(`Deseja excluir "${destino.nomeCidade}"?`)) {
    this.destinoService.delete(destino.id!).subscribe(() => {
      this.loadDestinos(); // Recarrega todos os menus do backend
    });
  }
}
















}