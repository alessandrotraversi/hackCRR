import { feUrl } from '../../config/api'

const privateUrl = 'sistema'

const linksData = [
  {
    title: 'Dashboard',
    caption: 'Pagina inicial',
    icon: 'blur_linear',
    link: `${feUrl}${privateUrl}/dashboard`
  },
  {
    title: 'Perfil',
    caption: 'A sua empresa',
    icon: 'store_mall_directory',
    link: `${feUrl}${privateUrl}/perfil`
  },
  {
    title: 'Trilhas',
    caption: 'As suas trilhas',
    icon: 'edit_road',
    link: `${feUrl}${privateUrl}/trilhas`
  },
  {
    title: 'Lista talentos',
    caption: 'Talentos nas suas trilhas',
    icon: 'supervisor_account',
    link: `${feUrl}${privateUrl}/talentos`
  }
]

// if business/perm_identity
// linear_scale/edit_road
// person_search/supervisor_account

export default linksData
