export interface Cliente {
  id: number;
  nombre: string;
  email: string;
  telefono?: string;
}

export interface Usuario {
  id: number;
  nombre: string;
  username: string;
  rol: string;
}

export interface Expediente {
  id: number;
  numeroExpediente: string;
  estado: string;
  descripcion?: string;
  fechaApertura: Date;
  cliente: Cliente;
}

export interface Archivo {
  id: number;
  nombreOriginal: string;
  mimetype: string;
  size: number;
}

export interface CargaArchivo {
  id: number;
  titulo: string;
  descripcion?: string;
  fechaCarga: Date;
  usuario: Usuario;
  archivos: Archivo[];
}

export interface ExpedienteResumen {
  id: number;
  numeroExpediente: string;
  cliente: string;
  estado: string;
  totalCargas: number;
  fechaApertura: Date;
}
