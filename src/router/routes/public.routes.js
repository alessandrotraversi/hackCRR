const routes = [
  {
    path: '/auth',
    component: () => import('layouts/PublicLayout.vue'),
    children: [
      { path: 'login', name: 'login', component: () => import('pages/public/Login.vue') },
      { path: 'cadastrar', name: 'signin', component: () => import('pages/public/Signin.vue') }
    ]
  }
]

export default routes
