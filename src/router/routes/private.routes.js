const routes = [
  {
    path: '/sistema',
    component: () => import('layouts/PrivateLayout.vue'),
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('pages/private/Dashboard.vue') }
    ]
  }
]

export default routes
