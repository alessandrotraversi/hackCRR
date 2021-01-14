const routes = [
  {
    path: '/sistema',
    component: () => import('layouts/PrivateLayout.vue'),
    children: [
      { path: 'dashboard', name: 'dashboard', component: () => import('pages/private/Dashboard.vue') },
      { path: 'perfil', name: 'profile', component: () => import('pages/private/Profile.vue') },
      { path: 'account', name: 'account', component: () => import('pages/private/Account.vue') },
      { path: 'trilhas', name: 'rails.list', component: () => import('pages/private/rails/RailsList.vue') },
      { path: 'trilhas/:id', name: 'rails.item', component: () => import('pages/private/rails/RailsItem.vue') },
      { path: 'trilhas/criar-nova', name: 'rails.create', component: () => import('pages/private/rails/RailsCreate.vue') },
      { path: 'talentos', name: 'talents.list', component: () => import('pages/private/talents/TalentsList.vue') },
      { path: 'talentos/:id', name: 'talents.item', component: () => import('pages/private/talents/TalentsItem.vue') }
    ]
  }
]

export default routes
