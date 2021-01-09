const routes = [
  {
    path: '/',
    component: () => import('layouts/PublicAuthLayout.vue'),
    children: [
      { path: '', name: 'login', component: () => import('pages/public/Login.vue') }
    ]
  }
]

export default routes
