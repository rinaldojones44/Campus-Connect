export const professorLinks = [
  { to: '/home', label: 'Dashboard', icon: 'home', end: true },
  { to: '/announcement', label: 'Announcements', icon: 'megaphone' },
  { to: '/event', label: 'Events', icon: 'calendar' },
  { to: '/uploadMaterial', label: 'Study Materials', icon: 'upload' },
  { to: '/attendance', label: 'Attendance', icon: 'clipboardCheck' },
  { to: '/profile', label: 'My Profile', icon: 'user' },
]

export const studentLinks = [
  { to: '/home', label: 'Dashboard', icon: 'home', end: true },
  { to: '/profile', label: 'My Profile', icon: 'user' },
  { to: '/material', label: 'Study Materials', icon: 'bookOpen' },
  { label: 'Fee Payment', icon: 'creditCard', soon: true },
  { to: '/attendanceDashboard', label: 'Attendance', icon: 'clipboardCheck' },
]

export const getWorkspaceLinks = (role) =>
  role === 'professor' ? professorLinks : studentLinks
