import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventarioService } from '../../Service/inventario.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventario.html',
})
export class InventarioComponent implements OnInit {
  productos: any[] = [];
  stockGeneral: number = 0;

  constructor(private inventarioService: InventarioService) {}

  ngOnInit() {
    this.productos = this.inventarioService.getProductos();
    this.calcularStockGeneral();
  }

  calcularTotal(stock: any): number {
    return Object.values(stock).reduce((acc: number, val: unknown) => acc + Number(val), 0);
  }

  calcularStockGeneral() {
    this.stockGeneral = this.productos
      .map(p => this.calcularTotal(p.stock))
      .reduce((acc, val) => acc + val, 0);
  }
}
