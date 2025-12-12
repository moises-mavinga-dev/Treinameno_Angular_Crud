import { Component, Inject, inject } from "@angular/core";
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from "@angular/material/dialog";
import { PacoteService } from "../../../services/pacote.service";
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatButtonModule } from "@angular/material/button";
import { MatInputModule } from "@angular/material/input";
import { Pacote, PacoteCreacaoDto, PacoteUpdateDto } from "../../../models/Pacote.model";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'app-pacote-form-dialog',
    standalone: true,
    imports: [
      CommonModule,
        MatFormFieldModule,
        MatButtonModule,
        MatInputModule,
        ReactiveFormsModule,
        MatDialogModule
    ],
    templateUrl: './pacote.form.dialog.component.html',
    styleUrl: './pacote.form.dialog.component.css'
})
export class PacoteFormDialogComponent {

    dialogRef = inject(MatDialogRef<PacoteFormDialogComponent>);
    pacoteService = inject(PacoteService);
    pacoteForm: FormGroup;
    title: string;

    constructor(@Inject(MAT_DIALOG_DATA) public pacote: Pacote | null) {

        if (pacote) {
            // MODO EDIÇÃO
            this.pacoteForm = new FormGroup({
                id: new FormControl(pacote.id),
                nome: new FormControl(pacote.nome || '', Validators.required),
                preco: new FormControl(pacote.preco || ''),
                duracaoDias: new FormControl(pacote.duracaoDias || ''),
                disponibilidade: new FormControl(pacote.disponibilidade || ''),
                destinoId: new FormControl(pacote.destinoId || ''),
            });

            this.title = 'Editar Pacote';
        } else {
            // MODO CRIAÇÃO
            this.pacoteForm = new FormGroup({
                nome: new FormControl('', Validators.required),
                preco: new FormControl(''),
                duracaoDias: new FormControl(''),
                disponibilidade: new FormControl(''),
                destinoId: new FormControl(''),
            });

            this.title = 'Criar Pacote';
        }
    }

    onSubmit() {
        if (this.pacoteForm.invalid) return;

        const formValue = this.pacoteForm.value;

        if (this.pacote?.id) {
            // UPDATE
            const updateData: PacoteUpdateDto = {
                nome: formValue.nome,
                preco: formValue.preco,
                duracaoDias: formValue.duracaoDias,
                disponibilidade: formValue.disponibilidade,
                destinoId: formValue.destinoId
            };

            this.pacoteService.update(this.pacote.id, updateData).subscribe({
                next: (updated) => this.dialogRef.close(updated),
                error: err => console.error("Erro Update:", err)
            });

        } else {
            // CREATE
            const createData: PacoteCreacaoDto = {
                nome: formValue.nome,
                preco: formValue.preco,
                duracaoDias: formValue.duracaoDias,
                disponibilidade: formValue.disponibilidade,
                destinoId: formValue.destinoId
            };

            this.pacoteService.create(createData).subscribe({
                next: (created) => this.dialogRef.close(created),
                error: err => console.error("Erro Create:", err)
            });
        }
    }
}
