import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ApiService } from '../api.service';

@Component({
  standalone: true,
  selector: 'app-orders-dialog',
  templateUrl: './orders-dialog.component.html',
  styleUrls: ['./orders-dialog.component.scss'],
  imports: [CommonModule, MatDialogModule, MatTableModule, MatButtonModule, MatIconModule]
})
export class OrdersDialogComponent implements OnInit {
  displayedColumns = ['orderId','requiredDate','shippedDate','shipName','shipAddress','shipCity'];
  rows: any[] = [];
  total = 0;
  loading = true;
  error = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { custId: number, customerName: string },
    private dialogRef: MatDialogRef<OrdersDialogComponent>,
    private api: ApiService
  ) {}

  ngOnInit(){ this.load(); }

  load(){
    this.loading = true; this.error = '';
    this.api.getOrders(this.data.custId, 1, 50).subscribe({
      next: (res:any) => { this.rows = res.items; this.total = res.total; this.loading = false; },
      error: err => { this.error = err?.error?.message ?? 'Unexpected error'; this.loading = false; }
    });
  }

  close(){ this.dialogRef.close(); }
}
