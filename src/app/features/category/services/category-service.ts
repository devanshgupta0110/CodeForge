import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';

import { AddCategoryRequest, Category } from '../models/category.model';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  // Injecting the HTTP client to make API calls and setting the base URL for the API
  private http = inject(HttpClient);
  private apiBaseUrl = environment.apiBaseUrl;

  // Set the call status signal to be used in the component to show the status of the API call

  addCategoryStatus = signal<'idle' | 'loading' | 'error' | 'success'>('idle');

  addCategory(category: AddCategoryRequest) {
    this.addCategoryStatus.set('loading');
    
// This is a post call

    this.http.post<void>(`${this.apiBaseUrl}/api/categories`, category).subscribe({
      next: () => {
        this.addCategoryStatus.set('success');
      },
      error: () => {
        this.addCategoryStatus.set('error');
      },
    });
  }

  // This is a get call from the API to get all the categories and return it as a resource to be used in the component
  getAllCategories() {
    return httpResource<Category[]>(() => `${this.apiBaseUrl}/api/categories`);
  }
}

