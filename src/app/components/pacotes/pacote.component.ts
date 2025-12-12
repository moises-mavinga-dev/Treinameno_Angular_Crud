import { Component, inject, Inject } from "@angular/core";
import { Pacote } from "../../models/Pacote.model";
import { PacoteService } from "../../services/pacote.service";
import { MatDialog } from "@angular/material/dialog";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatTableModule } from "@angular/material/table";
import { PacoteFormDialogComponent } from "./pacote.form/pacote.form.dialog.component";




@Component({
    selector:'app-pacote',
    imports:[MatCardModule,MatIconModule,MatButtonModule,MatTableModule],
    templateUrl:'./pacote.component.html',
    styleUrl:'./pacote.component.css'
})
export class PacoteComponent{
displayedColumns:string[]=["nome", "preco","duracaoDias","disponibilidade","destinoId"];
dataSource:Pacote[]=[];
pacoteServico= inject(PacoteService);
dialog =inject(MatDialog);



ngOnInit() {
  this.loadDestinos();
}  
loadDestinos() {
  this.pacoteServico.getAll().subscribe((pacote:Pacote[]) => {
    this.dataSource = pacote;
  });
}

onAdd() {
  const dialogRef = this.dialog.open(PacoteFormDialogComponent, { width: '500px',  maxWidth: '90vw' });
  dialogRef.afterClosed().subscribe((createdPacote: Pacote) => {
   if (createdPacote) {
    this.loadDestinos(); // Recarrega todos os menus do backend
   }
  });
}
onEdit(pacote: Pacote) {
  const dialogRef = /*this.dialog.open(PacoteFormDialogComponent, { width: '500px', 
maxWidth: '90vw', data: pacote });**/
this.dialog.open(PacoteFormDialogComponent, {
  width: "550px",      // ⬅ tamanho reduzido
  maxHeight: "70vh",
  disableClose: true,
  data: pacote || null
});
  dialogRef.afterClosed().subscribe((updatedPacote: Pacote) => {
    if (updatedPacote) {
     this.loadDestinos(); // Recarrega todos os menus do backend
    }
  });
}
onDelete(pacote: Pacote) {
  if (confirm(`Deseja excluir "${pacote.nome}"?`)) {
    this.pacoteServico.delete(pacote.id!).subscribe(() => {
      this.loadDestinos(); // Recarrega todos os menus do backend
    });
  }
}




}