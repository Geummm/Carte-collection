import { Component } from '@angular/core';
import { CollectionItemCard } from "./components/collection-item-card/collection-item-card";
import { CollectionItem } from './models/collection-item';

@Component({
  selector: 'app-root',
  imports: [CollectionItemCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  coin!: CollectionItem; 
  link!: CollectionItem;
  monstre!: CollectionItem;
  
  constructor() {
    this.coin = new CollectionItem();
    this.coin.name = 'Pièce de 1972';
    this.coin.description = 'Pièce de 50 centimes de francs.';
    this.coin.rarete = 'Commune';
    this.coin.image = 'img/coin.png';
    this.coin.price = 170;

    this.link= new CollectionItem();

    this.monstre=new CollectionItem();
    this.monstre.name = 'Monstre en peluche';
    this.monstre.description = 'Monstre en peluche de la série de jeux vidéo The Legend of Zelda.';
    this.monstre.rarete = 'Peu commune';
    this.monstre.image = 'img/monstre1.png';
  }

}
