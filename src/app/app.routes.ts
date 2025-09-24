import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { About } from './component/about/about';
import { Portfolio } from './component/portfolio/portfolio';
import { Contact } from './component/contact/contact';
import { Component } from '@angular/core';
import { NotFound } from './component/not-found/not-found';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full' ,title: 'Home'},
    {path:'home',component:Home ,title: 'Home'},
    {path:'about',component:About, title: 'About'},
    {path:'portfolio',component:Portfolio, title: 'Portfolio'},
    {path:'contact',component:Contact ,title: 'Contact'},
    {path:'**',component:NotFound ,title: 'NotFound'}

];
