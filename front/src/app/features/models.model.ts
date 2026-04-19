export interface Mascota {
  id: number;
  nombre: string;
  tipo: string; // Perro, Gato
  raza: string;
  color: string;
  tamano: string; // Grande, Mediano...
  sexo: string; // Macho, Hembra
  edad?: string; // Joven, Adulto...
  fotos?: Foto[]; // Fotos de la mascota
  usuarioId: number; // ID del usuario propietario
}

export interface Foto {
    id?: number;
    nombre: string;
    url?: string; // Base64 o URL
    descripcion?: string;
    fechaCreacion?: string;
}
//mock publicaciones

export interface UsuarioContacto { id: number; nombre: string; apellido: string; email: string; telefono: string; barrio: string; ciudad: string; puntos:number;}
export interface Ubicacion {
    barrio: string;
    ciudad: string;
    latitud: string;
    longitud: string;
}
export interface Publicacion {
  id: number;
  activo: boolean;
  estadoInicial: string; // Ajusta a tus Enums
  estadoCierre: string;
  fechaInicial: string;
  fechaModificacion: string;
  descripcion: string;
  mascota: Mascota;
  ubicacion: Ubicacion;
  usuarioId: number; 
  fotos : Foto[];
  avistamientos: Avistamiento[];
}
// mock data de publicaciones  [ {id: 1, activo: true, estadoInicial: 'Perdido Propio', estadoCierre: '', fechaInicial: '2026-04-19', fechaModificacion: '2026-04-19', descripcion: 'Visto cerca del parque', mascota: {id: 1, nombre: 'Firulais', tipo: 'Perro', raza: 'Mestizo', color: 'Marrón', tamano: 'Mediano', sexo: 'Macho'}, ubicacion: {barrio: 'Centro', ciudad: 'Ciudad X', latitud: '-34.6037', longitud: '-58.3816'}, usuarioId: 1, fotos : [{id: 1, nombre:'foto1.jpg'}], avistamientos : []}]

export interface Avistamiento {
  id: number;
  fechaCreacion: string;
  comentario: string;
  usuarioId: number;
  publicacionId: number;
  ubicacion: Ubicacion;
  fotos: Foto[];
}