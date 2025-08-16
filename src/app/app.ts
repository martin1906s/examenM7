import { Component } from '@angular/core';
import { EmpresaInfoComponent } from "./Components/empresa-info/empresa-info";
import { InventarioComponent } from "./Components/inventario/inventario";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [EmpresaInfoComponent, InventarioComponent]
})
export class AppComponent {}
