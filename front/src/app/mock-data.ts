import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Foto, Ubicacion } from './features/models.model';

export interface Avistamiento {
  id: number;
  fechaCreacion: string;
  comentario: string;
  usuarioId: number;
  publicacionId: number;
  ubicacion: Ubicacion;
  fotos: Foto[];
}

@Injectable({
  providedIn: 'root',
})
export class MockData implements InMemoryDbService {
  // Colecciones mock basadas en APIs de los controllers del back.
  createDb() {
    const validate = { valid: true };
    const me =  [
      {id: 1, token : 'mock_data_token_1', userId: 1, email: 'juan.perez@example.com', nombre: 'Juan Pérez', expiresIn: 600 },      
      {id: 2, token : 'mock_data_token_2', userId: 2, email: 'maria.gomez@example.com', nombre: 'María Gómez', expiresIn: 600 }
    ];

    const user = [
      {
        id: 1,
        nombre: 'Juan',
        apellido: 'Perez',
        email: 'juan.perez@example.com',
        telefono: '1160001111',
        barrio: 'Centro',
        ciudad: 'Buenos Aires',
        puntos: 120,
        publicaciones: [1],
      },
      {
        id: 2,
        nombre: 'Maria',
        apellido: 'Gomez',
        email: 'maria.gomez@example.com',
        telefono: '1160002222',
        barrio: 'Palermo',
        ciudad: 'Buenos Aires',
        puntos: 95,
        publicaciones: [2],
      },
    ];

    const mascotas = [
      {
        id: 1,
        usuarioId: 1,
        nombre: 'Firulais',
        raza: 'Mestizo',
        color: 'Marron',
        tamano: 'Mediano',
        tipo: 'Perro',
        sexo: 'Macho',
        fotos: [
          {
            id: 101,
            nombre: 'firulais-1.jpg',
            url: 'https://picsum.photos/seed/firulais/800/600',
            descripcion: 'Firulais en el parque',
          },
        ],
      },
      {
        id: 2,
        usuarioId: 2,
        nombre: 'Luna',
        raza: 'Persa',
        color: 'Blanco',
        tamano: 'Pequeno',
        tipo: 'Gato',
        sexo: 'Hembra',
        fotos: [
          {
            id: 102,
            nombre: 'luna-1.jpg',
            url: 'https://picsum.photos/seed/luna/800/600',
            descripcion: 'Luna descansando',
          },
        ],
      },
    ];

    const ubicaciones = [
      {
        id: 1,
        barrio: 'Centro',
        ciudad: 'Buenos Aires',
        latitud: '-34.6037',
        longitud: '-58.3816',
      },
      {
        id: 2,
        barrio: 'Palermo',
        ciudad: 'Buenos Aires',
        latitud: '-34.5883',
        longitud: '-58.4300',
      },
    ];

    const avistamientos: Avistamiento[] = [
      {
        id: 1,
        fechaCreacion: '2026-04-10T11:00:00',
        comentario: 'Lo vi cerca de una plaza',
        usuarioId: 2,
        publicacionId: 1,
        ubicacion: {
          barrio: 'Recoleta',
          ciudad: 'Buenos Aires',
          latitud: '-34.5880',
          longitud: '-58.3920',
        },
        fotos: [
          {
            id: 201,
            nombre: 'avistamiento-1.jpg',
            url: 'https://picsum.photos/seed/avistamiento1/800/600',
            descripcion: 'Foto del avistamiento',
          },
        ],
      },
      {
        id: 2,
        fechaCreacion: '2026-04-12T18:15:00',
        comentario: 'Parecia asustado y corrio hacia el norte',
        usuarioId: 1,
        publicacionId: 2,
        ubicacion: {
          barrio: 'Belgrano',
          ciudad: 'Buenos Aires',
          latitud: '-34.5600',
          longitud: '-58.4500',
        },
        fotos: [],
      },
    ];

    const publicaciones = [
      {
        id: 1,
        activo: true,
        estadoInicial: 'PERDIDO_PROPIO',
        estadoCierre: null,
        fechaInicial: '2026-04-09T08:30:00',
        fechaModificacion: '2026-04-10T11:00:00',
        descripcion: 'Se perdio en zona centro',
        usuarioId: 1,
        mascota: mascotas[0],
        ubicacion: ubicaciones[0],
        fotos: mascotas[0].fotos,
        avistamientos: [avistamientos[0]],
      },
      {
        id: 2,
        activo: false,
        estadoInicial: 'EN_ADOPCION',
        estadoCierre: 'ADOPTADO',
        fechaInicial: '2026-04-01T09:00:00',
        fechaModificacion: '2026-04-14T14:20:00',
        descripcion: 'Buscando hogar responsable',
        usuarioId: 2,
        mascota: mascotas[1],
        ubicacion: ubicaciones[1],
        fotos: mascotas[1].fotos,
        avistamientos: [avistamientos[1]],
      },
    ];

    const medal = [
      {
        id: 1,
        nombre: 'Primer Reporte',
        descripcion: 'Creaste tu primera publicacion',
      },
      {
        id: 2,
        nombre: 'Buen Samaritano',
        descripcion: 'Reportaste un avistamiento util',
      },
    ];

    return {
      validate,
      me,
      user,
      mascotas,
      publicaciones,
      avistamientos,
      medal,
      ubicaciones,
    };
  }
}