import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  private http = inject(HttpClient);

  // Must match your Spring Boot controller base URL
  private API = 'http://localhost:3000/api/customers';

  // Create/Register new customer
  registerCustomer(customerData: any): Observable<any> {
    return this.http.post(this.API, customerData);
  }

  // Get all customers
  getCustomers(): Observable<any> {
    return this.http.get(this.API);
  }

  // Get single customer by ID
  getCustomerById(customerId: number): Observable<any> {
    return this.http.get(`${this.API}/${customerId}`);
  }

  // Update customer by ID
  updateCustomer(customerData: any): Observable<any> {
    return this.http.put(`${this.API}/${customerData.id}`, customerData);
  }

  // Delete customer by ID
  deleteCustomer(customerId: number): Observable<any> {
    return this.http.delete(`${this.API}/${customerId}`);
  }
}

