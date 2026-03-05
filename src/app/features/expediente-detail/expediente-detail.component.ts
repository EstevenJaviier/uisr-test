import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ExpedienteService } from '../../core/services/expediente.service';
import { ArchivoService } from '../../core/services/archivo.service';
import { ExpedienteResumen, CargaArchivo } from '../../common/models';
import { LucideAngularModule, FileText, Upload, Calendar, Clock, User, ChevronRight, File as FileIcon } from 'lucide-angular';
import { FileUploaderComponent } from '../file-uploader/file-uploader.component';
import { Dialog } from '@angular/cdk/dialog';

@Component({
  selector: 'app-expediente-detail',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './expediente-detail.component.html'
})
export class ExpedienteDetailComponent implements OnInit {
  id!: number;
  resumen = signal<ExpedienteResumen | null>(null);
  cargas = signal<CargaArchivo[]>([]);
  showUpload = false;

  private dialog = inject(Dialog);

  readonly ChevronRightIcon = ChevronRight;
  readonly UploadIcon = Upload;
  readonly CalendarIcon = Calendar;
  readonly FileTextIcon = FileText;
  readonly ClockIcon = Clock;
  readonly UserIcon = User;
  readonly FileIcon = FileIcon;

  constructor(
    private route: ActivatedRoute,
    private expedienteService: ExpedienteService,
    private archivoService: ArchivoService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.id = +params['id'];
      this.loadData();
    });
  }

  loadData() {
    this.expedienteService.getResumen(this.id).subscribe(data => this.resumen.set(data));
    this.archivoService.getCargas(this.id).subscribe(data => this.cargas.set(data));
  }

  handleUpload() {
    const dialogRef = this.dialog.open<any>(FileUploaderComponent, {
      data: { expedienteId: this.id },
      width: '36rem',
    });

    dialogRef.closed.subscribe(({ok}) => {
      if(ok) {
        this.loadData();
      }
    });
  }
}
