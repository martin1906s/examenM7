import { Component, OnInit } from '@angular/core';
import { InventarioService } from '../../Service/inventario.service';

@Component({
  selector: 'app-empresa-info',
  templateUrl: './empresa-info.html'
})
export class EmpresaInfoComponent implements OnInit {
  empresa: any;

  constructor(private inventarioService: InventarioService) {}

  ngOnInit() {
    this.empresa = this.inventarioService.getEmpresa();
  }
}
