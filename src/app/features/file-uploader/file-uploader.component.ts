import { Component, Input, Output, EventEmitter, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ArchivoService } from '../../core/services/archivo.service';
import {
  LucideAngularModule,
  X,
  CloudUpload,
  File as FileIcon,
  Trash2,
  CheckCircle,
} from 'lucide-angular';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';

@Component({
  selector: 'app-file-uploader',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './file-uploader.component.html',
})
export class FileUploaderComponent {
  titulo = signal('');
  descripcion = signal('');
  selectedFiles = signal<File[]>([]);
  uploading = signal(false);

  private dialogRef = inject(DialogRef);

  private dataInjected = inject(DIALOG_DATA) as any;
  expedienteId = this.dataInjected.expedienteId;

  readonly XIcon = X;
  readonly CloudIcon = CloudUpload;
  readonly FileIcon = FileIcon;
  readonly TrashIcon = Trash2;
  readonly CheckIcon = CheckCircle;

  constructor(private archivoService: ArchivoService) {}

  onFileSelected(event: any) {
    const files = event.target.files;
    if (files) {
      this.selectedFiles().push(...Array.from(files as FileList));
    }
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files) {
      this.selectedFiles().push(...Array.from(files as FileList));
    }
  }

  removeFile(index: number) {
    this.selectedFiles().splice(index, 1);
  }

  canUpload() {
    return this.titulo().trim() && this.selectedFiles().length > 0;
  }

  upload() {
    if (!this.canUpload()) return;
    this.uploading.set(true);
    const userStr = localStorage.getItem('user');
    const usuarioId = userStr ? JSON.parse(userStr).id : 1;

    this.archivoService
      .uploadFiles(
        this.expedienteId,
        this.titulo(),
        this.descripcion(),
        usuarioId,
        this.selectedFiles(),
      )
      .subscribe({
        next: () => {
          this.uploading.set(false);
          this.dialogRef.close({ ok: true });
        },
        error: (err) => {
          this.uploading.set(false);
          alert('Error al subir archivos');
        },
      });
  }

  closeDialog() {
    this.dialogRef.close();
  }
}
