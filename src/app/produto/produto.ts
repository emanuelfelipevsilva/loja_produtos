import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LojaService } from '../model/loja-service';
import { Produto } from '../model/loja';

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <button class="btn-voltar" [routerLink]="['/']">← Voltar para a Loja</button>
      
      <div class="form-group">
        <label for="idProduto">Buscar produto por ID:</label>
        <div class="buscar-container">
          <input
            type="number"
            id="idProduto"
            [(ngModel)]="idBusca"
            placeholder="Digite o ID do produto"
            class="form-control"
            min="1"
          >
          <button (click)="buscarPorId()" class="btn btn-buscar">
            Buscar
          </button>
        </div>
      </div>

      <div *ngIf="carregando" class="loading">Carregando produto...</div>
     
      <div *ngIf="produto && !carregando" class="produto-detalhe">
        <div class="produto-imagem">
          <img [src]="'https://via.placeholder.com/400x400/007bff/ffffff?text=' + produto.nome.substring(0,1)" 
               [alt]="produto.nome"
               class="imagem-grande">
        </div>
        
        <div class="produto-info">
          <h1>{{ produto.nome }}</h1>
          <div class="info-grid">
            <div class="info-item">
              <strong>ID:</strong> {{ produto.id }}
            </div>
            <div class="info-item">
              <strong>Marca:</strong> {{ produto.marca }}
            </div>
            <div class="info-item preco">
              <strong>Preço:</strong> R$ {{ produto.preco.toFixed(2) }}
            </div>
            <div class="info-item">
              <strong>Estoque:</strong> {{ produto.quantidade }} unidades
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="erro && !carregando" class="error">
        {{ erro }}
      </div>

      <div *ngIf="!produto && !carregando && !erro" class="instrucoes">
        <p>Digite um ID de produto para ver os detalhes ou clique em um produto na página inicial.</p>
      </div>
    </div>
  `,
  styles: [`
    .container { 
      max-width: 1000px; 
      margin: 20px auto; 
      padding: 20px; 
    }
    
    .btn-voltar {
      background: #6c757d;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      margin-bottom: 20px;
    }
    
    .form-group { 
      margin-bottom: 30px; 
    }
    
    .buscar-container {
      display: flex;
      gap: 10px;
      max-width: 400px;
    }
    
    .form-control {
      flex: 1;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }
    
    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .btn-buscar {
      background: #007bff;
      color: white;
    }
    
    .btn-buscar:hover { 
      background: #0056b3; 
    }
    
    .produto-detalhe {
      display: grid;
      grid-template-columns: 1fr 2fr;
      gap: 40px;
      margin-top: 30px;
      align-items: start;
    }
    
    .produto-imagem {
      text-align: center;
    }
    
    .imagem-grande {
      width: 100%;
      max-width: 400px;
      height: auto;
      border-radius: 8px;
    }
    
    .produto-info h1 {
      margin: 0 0 20px 0;
      color: #333;
    }
    
    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
      margin-bottom: 30px;
    }
    
    .info-item {
      padding: 15px;
      background: #f8f9fa;
      border-radius: 4px;
    }
    
    .info-item.preco {
      color: #28a745;
      font-weight: bold;
      font-size: 1.2em;
    }
    
    .loading, .error, .instrucoes { 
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
    
    .instrucoes {
      background: #f8f9fa;
      color: #6c757d;
    }
  `]
})
export class ProdutoComponent implements OnInit {
  idBusca: number = 0;
  produto: Produto | null = null;
  carregando: boolean = false;
  erro: string = '';

  private lojaService = inject(LojaService);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      if (id) {
        this.idBusca = id;
        this.carregarProduto(id);
      }
    });
  }

  carregarProduto(id: number): void {
    this.carregando = true;
    this.erro = '';
    this.produto = null;

    this.lojaService.obterProdutoId(id).subscribe({
      next: (produto: Produto) => {
        this.carregando = false;
        this.produto = produto;
      },
      error: (erro: any) => {
        this.carregando = false;
        this.erro = 'Produto não encontrado. Verifique o ID e tente novamente.';
        console.error('Erro na requisição:', erro);
      }
    });
  }

  buscarPorId(): void {
    if (!this.idBusca || this.idBusca <= 0) {
      this.erro = 'Por favor, digite um ID válido.';
      return;
    }
    this.carregarProduto(this.idBusca);
  }
}