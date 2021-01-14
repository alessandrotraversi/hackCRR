const routes = [
  {
    path: '/',
    component: () => import('layouts/DefaultLayout.vue'),
    children: [
      { path: '', component: () => import('pages/default/Index.vue') },
      { path: '*', component: () => import('pages/default/Error404.vue') }
    ]
  }
]

export default routes
