import { Component, Inject, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { DestinoService } from '../../../services/destino.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { Destino, DestinoCreateDto, DestinoUpdateDto } from '../../../models/destino.model';

@Component({
  selector: 'app-destino',
  imports: [CommonModule,
MatDialogModule,
MatFormFieldModule,
MatButtonModule,
MatInputModule,
ReactiveFormsModule],
  templateUrl: './destino.component.html',
  styleUrl: './destino.component.css'
})
export class DestinoComponent {
    dialogRef = inject(MatDialogRef<DestinoComponent>);
  destinoService = inject(DestinoService);
  destinoForm: FormGroup;
  title: string;



 constructor(@Inject(MAT_DIALOG_DATA) public destino: Destino) {
  if (destino) {
    // Modo de edição
    this.destinoForm = new FormGroup({
      id: new FormControl(destino.id),
      nomeCidade: new FormControl(destino.nomeCidade|| '', Validators.required),
      pais: new FormControl(destino.pais|| '', Validators.required),
      descricao: new FormControl(destino.descricao ||  ''),
      imagem: new FormControl(destino.imagem || ''),
    });
    this.title = 'Editar menu';
  } else {
    // Modo de criação - não inclui o campo ID
    this.destinoForm = new FormGroup({
      nomeCidade: new FormControl('', Validators.required),
      pais: new FormControl('', Validators.required),
      descricao: new FormControl( ''),
      imagem: new FormControl(''),

    });
    this.title = 'Criar novo destino';
  }
}

onSubmit() {
  if (this.destinoForm.invalid) {
    return;
  }

  const formValue = this.destinoForm.value;

  if (this.destino?.id) {
    // Update - usar DestinoUpdateDto
    const updateData: DestinoUpdateDto = {
      nomeCidade: formValue.nomeCidade,
      pais: formValue.pais,
      descricao: formValue.descricao || '',
      imagem: formValue.imagem || ''
    };
    
    this.destinoService.update(this.destino.id, updateData).subscribe({
      next: (updatedDestino) => this.dialogRef.close(updatedDestino),
      error: err => {
        console.error('Error update:', err);
        console.error('Error details:', err.error);
      }
    });
  } else {
    // Create - usar DestinoCreateDto
    const createData: DestinoCreateDto = {
      nomeCidade: formValue.nomeCidade,
      pais: formValue.pais,
      descricao: formValue.descricao || '',
      imagem: formValue.imagem || ''
    };
    
    this.destinoService.create(createData).subscribe({
      next: (createdDestino) => this.dialogRef.close(createdDestino),
      error: err => {
        console.error('Error create:', err);
        console.error('Error details:', err.error);
      }
    });
  }
}

}
