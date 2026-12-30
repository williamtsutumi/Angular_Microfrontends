import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

interface Produto {
  nome: string;
  valor: string;
  imagem: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  produtos: Produto[] = [
    {
      nome: 'Camiseta Angular',
      valor: '79.90',
      imagem: 'https://picsum.photos/id/1/200/150'
    },
    {
      nome: 'Caneca Programador',
      valor: '49.90',
      imagem: 'https://picsum.photos/id/10/200/150'
    },
    {
      nome: 'Garrafa Térmica',
      valor: '99.90',
      imagem: 'https://picsum.photos/id/11/200/150'
    },
    {
      nome: 'Mouse sem Fio',
      valor: '149.90',
      imagem: 'https://picsum.photos/id/12/200/150'
    },
    {
      nome: 'Teclado',
      valor: '19.90',
      imagem: 'https://picsum.photos/id/13/200/150'
    },
  ];
}
