import { Routes } from '@angular/router';
import { Login } from './Pages/login/login';
import { Layout } from './Pages/layout/layout';
import { Dashboard } from './Pages/dashboard/dashboard';
import { Vehicles } from './Pages/vehicles/vehicles';
import { Customer } from './Pages/customer/customer';
import { Booking } from './Pages/booking/booking';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        component: Login
    },
    {
        path: '',
        component: Layout,
        children: [
            {
                path: 'dashboard',
                component: Dashboard
            },
            {
                path: 'vehicles',
                component: Vehicles
            },
            {
                path: 'booking',
                component: Booking
            },
            {
                path: 'customer',
                component: Customer
            }
        ]
    }
];
