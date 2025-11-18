import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LojaService } from '../model/loja-service';
import { Produto } from '../model/loja';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h2>Nossos Produtos</h2>
     
      <div *ngIf="carregando" class="loading">Carregando produtos...</div>
     
      <div *ngIf="erro && !carregando" class="error">
        {{ erro }}
      </div>

      <div class="produtos-grid">
        <div *ngFor="let produto of produtos" class="produto-item">
          <div class="produto-imagem">
            <img [src]="'https://via.placeholder.com/200x200/007bff/ffffff?text=' + produto.nome.substring(0,1)" 
                 [alt]="produto.nome"
                 class="imagem-produto">
          </div>
          <div class="produto-detalhes">
            <h4>{{ produto.nome }}</h4>
            <p class="marca"><strong>Marca:</strong> {{ produto.marca }}</p>
            <p class="preco"><strong>Preço:</strong> R$ {{ produto.preco.toFixed(2) }}</p>
            <p class="quantidade"><strong>Estoque:</strong> {{ produto.quantidade }} unidades</p>
            <button class="btn-detalhes" [routerLink]="['/produto', produto.id]">Ver Detalhes</button>
          </div>
        </div>
      </div>

      <div *ngIf="produtos?.length === 0 && !carregando" class="no-results">
        Nenhum produto encontrado.
      </div>
    </div>
  `,
  styles: [`
    .container { 
      max-width: 1200px; 
      margin: 20px auto; 
      padding: 20px; 
    }
    
    h2 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
    }
    
    .produtos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    
    .produto-item {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 15px;
      background: white;
    }
    
    .produto-imagem {
      text-align: center;
      margin-bottom: 15px;
    }
    
    .imagem-produto {
      width: 200px;
      height: 200px;
      object-fit: cover;
      border-radius: 4px;
    }
    
    .produto-detalhes h4 {
      margin: 0 0 10px 0;
      color: #333;
      font-size: 1.2em;
    }
    
    .marca {
      color: #666;
      margin: 5px 0;
    }
    
    .preco {
      color: #28a745;
      font-weight: bold;
      font-size: 1.1em;
      margin: 5px 0;
    }
    
    .quantidade {
      color: #6c757d;
      margin: 5px 0;
    }
    
    .btn-detalhes {
      width: 100%;
      padding: 10px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      margin-top: 10px;
    }
    
    .btn-detalhes:hover {
      background: #0056b3;
    }
    
    .loading, .error, .no-results { 
      text-align: center;
      margin-top: 20px; 
      padding: 20px; 
      border-radius: 4px; 
    }
    
    .loading { 
      background: #e3f2fd; 
      color: #1565c0; 
    }
    
    .error { 
      background: #ffebee; 
      color: #c62828; 
    }
    
    .no-results { 
      background: #fff3cd; 
      color: #856404; 
    }
  `]
})
export class Inicio implements OnInit {
  produtos: Produto[] = [];
  carregando: boolean = false;
  erro: string = '';

  private lojaService = inject(LojaService);

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.carregando = true;
    this.erro = '';

    this.lojaService.obterProdutos().subscribe({
      next: (produtos: Produto[]) => {
        this.carregando = false;
        this.produtos = produtos;
      },
      error: (erro: any) => {
        this.carregando = false;
        this.erro = 'Erro ao carregar produtos. Verifique sua conexão.';
        console.error('Erro na requisição:', erro);
      }
    });
  }
}