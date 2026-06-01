import { NavItem } from '@/types'

export const SITE_NAME = 'نور الهدى'
export const SITE_NAME_EN = 'Noor al-Huda'
export const SITE_DESCRIPTION = 'منصة إسلامية شاملة تحتوي على قصص الأنبياء، الخرائط التفاعلية، التسلسل الزمني، والمزيد'

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', labelAr: 'الرئيسية', href: '/', icon: 'home' },
  { label: 'Prophets', labelAr: 'الأنبياء', href: '/prophets', icon: 'book' },
  { label: 'Tree', labelAr: 'الشجرة', href: '/tree', icon: 'git-branch' },
  { label: 'Maps', labelAr: 'الخرائط', href: '/maps', icon: 'map' },
  { label: 'More', labelAr: 'المزيد', href: '/more', icon: 'more-horizontal' },
]

export const PROPHETS = [
  { id: 'adam', nameAr: 'آدم', nameEn: 'Adam', order: 1 },
  { id: 'idris', nameAr: 'إدريس', nameEn: 'Idris', order: 2 },
  { id: 'nuh', nameAr: 'نوح', nameEn: 'Nuh', order: 3 },
  { id: 'hud', nameAr: 'هود', nameEn: 'Hud', order: 4 },
  { id: 'salih', nameAr: 'صالح', nameEn: 'Salih', order: 5 },
  { id: 'ibrahim', nameAr: 'إبراهيم', nameEn: 'Ibrahim', order: 6 },
  { id: 'lut', nameAr: 'لوط', nameEn: 'Lut', order: 7 },
  { id: 'ismail', nameAr: 'إسماعيل', nameEn: 'Ismail', order: 8 },
  { id: 'ishaq', nameAr: 'إسحاق', nameEn: 'Ishaq', order: 9 },
  { id: 'yaqub', nameAr: 'يعقوب', nameEn: 'Yaqub', order: 10 },
  { id: 'yusuf', nameAr: 'يوسف', nameEn: 'Yusuf', order: 11 },
  { id: 'ayyub', nameAr: 'أيوب', nameEn: 'Ayyub', order: 12 },
  { id: 'shuayb', nameAr: 'شعيب', nameEn: 'Shuayb', order: 13 },
  { id: 'musa', nameAr: 'موسى', nameEn: 'Musa', order: 14 },
  { id: 'harun', nameAr: 'هارون', nameEn: 'Harun', order: 15 },
  { id: 'dawud', nameAr: 'داود', nameEn: 'Dawud', order: 16 },
  { id: 'sulayman', nameAr: 'سليمان', nameEn: 'Sulayman', order: 17 },
  { id: 'ilyas', nameAr: 'إلياس', nameEn: 'Ilyas', order: 18 },
  { id: 'alyasa', nameAr: 'اليسع', nameEn: 'Alyasa', order: 19 },
  { id: 'yunus', nameAr: 'يونس', nameEn: 'Yunus', order: 20 },
  { id: 'dhulkifl', nameAr: 'ذو الكفل', nameEn: 'Dhulkifl', order: 21 },
  { id: 'zakariyya', nameAr: 'زكريا', nameEn: 'Zakariyya', order: 22 },
  { id: 'yahya', nameAr: 'يحيى', nameEn: 'Yahya', order: 23 },
  { id: 'isa', nameAr: 'عيسى', nameEn: 'Isa', order: 24 },
  { id: 'muhammad', nameAr: 'محمد', nameEn: 'Muhammad', order: 25 },
]
