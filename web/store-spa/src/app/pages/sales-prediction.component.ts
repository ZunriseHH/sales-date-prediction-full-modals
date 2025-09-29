import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';

import { ApiService } from '../api.service';
import { MatDialog } from '@angular/material/dialog';
import { OrdersDialogComponent } from '../components/orders-dialog.component';
import { NewOrderDialogComponent } from '../components/new-order-dialog.component';

@Component({
  standalone: true,
  selector: 'app-sales-prediction',
  templateUrl: './sales-prediction.component.html',
  styleUrls: ['./sales-prediction.component.scss'],
  imports: [
    CommonModule, ReactiveFormsModule,
    // UI
    MatToolbarModule, MatCardModule,
    // Tabla + paginación
    MatTableModule, MatPaginatorModule,
    // Búsqueda
    MatFormFieldModule, MatInputModule, MatButtonModule
  ]
})
export class SalesPredictionComponent implements OnInit {
  // columnas visibles
  displayedColumns = ['customerName','lastOrderDate','nextPredictedOrder','actions'];

  // datos
  rows: any[] = [];
  total = 0;

  // paginación server-side
  pageSize = 10;
  pageIndex = 0;
  pageSizeOptions = [5, 10, 25, 50];

  // búsqueda
  search = new FormControl('');

  // cargando
  loading = false;

  constructor(private api: ApiService, private dialog: MatDialog){}

  ngOnInit(){ this.load(); }

  load(){
    this.loading = true;
    const sort = 'CustomerName';
    const dir = 'asc';
    const page = this.pageIndex + 1;

    this.api.getPredictions(this.search.value ?? '', page, this.pageSize, sort, dir)
      .subscribe({
        next: (res: any) => {
          this.total = res.total;
          this.rows = res.items;
          this.loading = false;
        },
        error: _ => { this.rows = []; this.total = 0; this.loading = false; }
      });
  }

  onSearch(){
    this.pageIndex = 0; // al cambiar búsqueda, volvemos a página 1
    this.load();
  }

  onPage(e: PageEvent){
    this.pageIndex = e.pageIndex;
    this.pageSize  = e.pageSize;
    this.load();
  }

  trackRow = (_: number, r: any) => r.custId;

  viewOrders(row: any){
    this.dialog.open(OrdersDialogComponent, {
      width: '900px',
      data: { custId: row.custId, customerName: row.customerName }
    });
  }

  newOrder(row: any){
    this.dialog.open(NewOrderDialogComponent, {
      width: '640px',
      data: { custId: row.custId, customerName: row.customerName }
    }).afterClosed().subscribe(ok => {
      if (ok) this.load(); // refresca predicción si creaste pedido
    });
  }
}
