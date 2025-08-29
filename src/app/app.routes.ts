import { Routes } from '@angular/router';
import { AnimeDetails } from './anime-details/anime-details';
import { Home } from './home/home';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:"full"},
    {path:'details/:id',component:AnimeDetails},
    {path:'home',component:Home}
];
