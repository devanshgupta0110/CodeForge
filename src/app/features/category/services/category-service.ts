import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { environment } from '../../../../environments/environment';

import { AddCategoryRequest, Category, UpdateCategoryRequestDto } from '../models/category.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {

  // Injecting the HTTP client to make API calls and setting the base URL for the API
  private http = inject(HttpClient);
  private apiBaseUrl = environment.apiBaseUrl;

  // Set the call status signal to be used in the component to show the status of the API call

  addCategoryStatus = signal<'idle' | 'loading' | 'error' | 'success'>('idle');
  updateCategoryStatus = signal<'idle' | 'loading' | 'error' | 'success'>('idle');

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

  // Get category by Id
  getCategoryById(id: InputSignal<string | undefined>) {
  
    // Use http resource with a signal to get the category by id and return it as a resource to be used in the component
    return httpResource<Category>(() => {
      const categoryId = id();
      return categoryId ? `${this.apiBaseUrl}/api/categories/${categoryId}` : undefined;
    });
  
  }

  updateCategory(id: string, updateCategoryRequestDto: UpdateCategoryRequestDto) {
    this.updateCategoryStatus.set('loading');

    // Call the API to update the category by id and return the status of the API call to be used in the component
    this.http.put<void>(`${this.apiBaseUrl}/api/categories/${id}`, updateCategoryRequestDto).subscribe({
      next: () => {
        this.updateCategoryStatus.set('success');
      },
      error: () => {
        this.updateCategoryStatus.set('error');
      },
    });
  }

  deleteCategory(id: string) : Observable<void> {
   return this.http.delete<void>(`${this.apiBaseUrl}/api/categories/${id}`);
  }
}


