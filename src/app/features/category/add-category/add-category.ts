import { Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../services/category-service';
import { AddCategoryRequest } from '../models/category.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-add-category',
  styleUrl: './add-category.css',
  templateUrl: './add-category.html',
})
export class AddCategory {

  private router = inject(Router);
  constructor() {

      effect(() => {
       // Redirect to category list page or show success message
      if (this.categoryService.addCategoryStatus() === 'success') {
        this.categoryService.addCategoryStatus.set('idle');
        this.router.navigate(['/admin/categories']);
        // Show error message to the user
      } else if (this.categoryService.addCategoryStatus() === 'error') {
        console.error('Failed to add category');
       
      }
  },
    )
  }


  private categoryService = inject(CategoryService);

  private readonly addCategoryStatusEffect = effect(() => {
    const status = this.categoryService.addCategoryStatus();

    if (status === 'success') {
      console.error('Success');

      

      // Redirect back to category list page
    }

    if (status === 'error') {
      console.error('Add Category Request Failed');
    }
  });

  // 1 Import reactive forms module

  // 2 Form groups -> FormControls

  addCategoryFormGroup = new FormGroup({

    name : new FormControl<string>('',{
      nonNullable : true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    urlHandle : new FormControl<string>('',{
      nonNullable : true,
      validators: [Validators.required, Validators.maxLength(200)]
    })
  })

  get nameFormControl() {
    return this.addCategoryFormGroup.controls.name;

  }

    get urlHandleFormControl() {
    return this.addCategoryFormGroup.controls.urlHandle ;

  }

  onSubmit() {
    const addCategoryFormValue = this.addCategoryFormGroup.getRawValue();
  
    const addCategoryRequestDto: AddCategoryRequest = {
      name: addCategoryFormValue.name,
      urlHandle: addCategoryFormValue.urlHandle,
    };
    
    // It will call the API to add the category and update the status signal accordingly
    this.categoryService.addCategory(addCategoryRequestDto);

    // Effect signal to be triggered when the status signal is updated
  
  }
}
