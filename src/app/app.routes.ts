import { Routes } from '@angular/router';
import { CategoryList } from './features/category/category-list/category-list';
import { AddCategory } from './features/category/add-category/add-category';
import { EditCategory } from './features/category/edit-category/edit-category';

export const routes: Routes = [
    {
        path: 'admin/categories',
        component: CategoryList,
    },
    {
        // Add category route to add a new category
        path: 'admin/categories/add',
        component: AddCategory,
    },
    {
        // Varible identifier is used to pass the category id to the edit component
        path: 'admin/categories/edit/:id',
        component: EditCategory,
    }
];
