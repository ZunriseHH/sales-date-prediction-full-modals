import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiService } from '../api.service';

@Component({
  standalone: true,
  selector: 'app-new-order-dialog',
  templateUrl: './new-order-dialog.component.html',
  styleUrls: ['./new-order-dialog.component.scss'],
  imports: [
    CommonModule, MatDialogModule, ReactiveFormsModule,
    MatFormFieldModule, MatSelectModule, MatInputModule, MatButtonModule,
    MatDatepickerModule, MatNativeDateModule, MatIconModule
  ]
})
export class NewOrderDialogComponent implements OnInit {
  employees: any[] = [];
  shippers: any[] = [];
  products: any[] = [];
  submitting = false;

  form = this.fb.group({
    empId: [null, Validators.required],
    shipperId: [null, Validators.required],
    shipName: ['', Validators.required],
    shipAddress: ['', Validators.required],
    shipCity: ['', Validators.required],
    shipCountry: ['', Validators.required],
    shipRegion: [''],
    shipPostalCode: [''],
    orderDate: [new Date(), Validators.required],
    requiredDate: [new Date(), Validators.required],
    shippedDate: [null],
    freight: [0, [Validators.required, Validators.min(0)]],
    productId: [null, Validators.required],
    unitPrice: [null],
    qty: [1, [Validators.required, Validators.min(1)]],
    discount: [0, [Validators.min(0)]]
  });

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: { custId: number, customerName: string },
    private dialogRef: MatDialogRef<NewOrderDialogComponent>,
    private fb: FormBuilder,
    private api: ApiService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(){
    this.api.getEmployees().subscribe(x => this.employees = x);
    this.api.getShippers().subscribe(x => this.shippers = x);
    this.api.getProducts().subscribe(x => this.products = x);
  }

  submit(){
    if (this.form.invalid || this.submitting) return;
    this.submitting = true;

    const v = this.form.value;
    const body = {
      custId: this.data.custId,
      empId: v.empId,
      shipperId: v.shipperId,
      shipName: v.shipName,
      shipAddress: v.shipAddress,
      shipCity: v.shipCity,
      shipCountry: v.shipCountry,
      shipRegion: v.shipRegion || null,
      shipPostalCode: v.shipPostalCode || null,
      orderDate: v.orderDate,
      requiredDate: v.requiredDate,
      shippedDate: v.shippedDate || null,
      freight: v.freight ?? 0,
      productId: v.productId,
      unitPrice: v.unitPrice, // si es null, el SP usa el precio del producto
      qty: v.qty,
      discount: v.discount ?? 0
    };

    this.api.postOrder(body).subscribe({
      next: (res:any) => {
        this.snack.open(`Order ${res?.orderId ?? ''} created`, 'OK', { duration: 2500 });
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.snack.open(err?.error?.message ?? 'Failed to create order', 'Close', { duration: 4000 });
        this.submitting = false;
      }
    });
  }
}
