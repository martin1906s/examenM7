import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InventarioService {
  empresa = {
    nombre: "Fashion Trends",
    ruc: "1234567890001",
    direccion: "Av. 10 de Agosto y Juan Pablo Sanz, Quito, Ecuador"
  };

  productos = [
    {
      nombre: "Camisa",
      categoria: "Ropa Formal",
      stock: {
        sucursal1: 10,
        sucursal2: 5,
        sucursal3: 3,
        sucursal4: 8,
        sucursal5: 6
      }
    },
    {
      nombre: "Jean",
      categoria: "Casual",
      stock: {
        sucursal1: 15,
        sucursal2: 10,
        sucursal3: 7,
        sucursal4: 12,
        sucursal5: 9
      }
    },
    {
      nombre: "Chaqueta",
      categoria: "Abrigos",
      stock: {
        sucursal1: 4,
        sucursal2: 2,
        sucursal3: 1,
        sucursal4: 3,
        sucursal5: 5
      }
    }
    ,
    {
      nombre: "Zapatos",
      categoria: "Calzado",
      stock: {
        sucursal1: 8,
        sucursal2: 6,
        sucursal3: 4,
        sucursal4: 7,
        sucursal5: 5
      }
    },
    {
      nombre: "Bolso",
      categoria: "Accesorios",
      stock: {
        sucursal1: 12,
        sucursal2: 9,
        sucursal3: 6,
        sucursal4: 10,
        sucursal5: 8
      }
    }
  ];

  constructor() { }

  getEmpresa() {
    return this.empresa;
  }

  getProductos() {
    return this.productos;
  }
}

