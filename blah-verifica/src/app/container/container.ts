import { Component } from '@angular/core';
import { Macchina } from '../macchina/macchina';


@Component({
  selector: 'app-container',
  imports: [Macchina],
  templateUrl: './container.html',
  styleUrl: './container.css'
})
export class Container {
    lista = ['Escavatore','Bulldozer','Camion ribaltabile','Compattatore','Betoniera','Rullo compressore','Gru','Mini escavatore','Carroponte','Segatrice per asfalto']
}
