import { Component, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryService } from '../services/category-service';
import { UpdateCategoryRequestDto } from '../models/category.model';

@Component({
  // Import the reactive forms module as they are standalone components and not part of any module
  imports: [ReactiveFormsModule],
  selector: 'app-edit-category',
  styleUrl: './edit-category.css',
  templateUrl: './edit-category.html',
})
export class EditCategory {

  // Create a constructor to inject the service and the router to get the category id from the route parameters
  constructor() {

    effect(() => {
     if (this.categoryService.updateCategoryStatus() === 'success') {
      this.categoryService.updateCategoryStatus.set('idle');
        this.router.navigate(['/admin/categories']);  
      }

      if (this.categoryService.updateCategoryStatus() === 'error') {
        this.categoryService.updateCategoryStatus.set('idle');
        console.error('Error updating category');
      }
    });
  }

  // Set up the component binding
  // Signal coming as roue parameter from the router to get the category id to be edited
  id = input<string>();

  // Inject the router to navigate to the category list page after the category is updated
  private router = inject(Router);

  // Inject the service to get the category by id and edit it
  private categoryService = inject(CategoryService);

  // Pass the signal to the service to get the category by id and return it as a resource to be used in the component
  categoryResourceRef = this.categoryService.getCategoryById(this.id);

  categoryResponse = this.categoryResourceRef.value;

 editCategoryFormGroup = new FormGroup({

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
    return this.editCategoryFormGroup.controls.name;

  }

    get urlHandleFormControl() {
    return this.editCategoryFormGroup.controls.urlHandle;

  }

// Effect to set the form controls with the category response values when the category response is available
  effectRef = effect(() => {
   this.editCategoryFormGroup.controls.name.patchValue(this.categoryResponse()?.name ?? '');
   this.editCategoryFormGroup.controls.urlHandle.setValue(this.categoryResponse()?.urlHandle ?? '');
  })

  onSubmit() {
// Check if the form is valid before submitting
   const id = this.id();
    if(!this.editCategoryFormGroup.valid || !id) {
      return;
    }

   const formRawValue = this.editCategoryFormGroup.getRawValue();

   const updateCategoryRequestDto : UpdateCategoryRequestDto = {
    name: formRawValue.name,
    urlHandle: formRawValue.urlHandle,
   };
   
    this.categoryService.updateCategory(this.id()!, updateCategoryRequestDto);
}

deleteCategory() {
  const id = this.id();
  if(!id) {
    return;
  }

  this.categoryService.deleteCategory(id).subscribe({
    next: () => {
      this.router.navigate(['/admin/categories']);
    },
    error: () => {
      console.error('Error deleting category');
    },
  });
}
}


