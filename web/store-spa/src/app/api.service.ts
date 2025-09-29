import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  getPredictions(search='', page=1, pageSize=10, sort='CustomerName', dir='asc') {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize).set('sort', sort).set('dir', dir);
    if (search) params = params.set('search', search);
    return this.http.get<any>('/api/predictions', { params });
  }
  getOrders(custId: number, page=1, pageSize=10, sort='orderid', dir='desc') {
    let params = new HttpParams().set('page', page).set('pageSize', pageSize).set('sort', sort).set('dir', dir);
    return this.http.get<any>(`/api/customers/${custId}/orders`, { params });
  }
  getEmployees(){ return this.http.get<any[]>('/api/employees'); }
  getShippers(){ return this.http.get<any[]>('/api/shippers'); }
  getProducts(){ return this.http.get<any[]>('/api/products'); }
  postOrder(body: any){ return this.http.post('/api/orders', body); }
}
