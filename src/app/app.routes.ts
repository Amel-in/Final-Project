import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Products } from './Pages/products/products';
import { Contact } from './Pages/contact/contact';
import { SingleListview } from './single-listview/single-listview';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
    {path:'products',component:Products},
    {path:'contact',component:Contact},
    {path:'singleview-list/:id',component:SingleListview}
];
