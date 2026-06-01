'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from '@/components/layout/Header'

interface MapPin {
  id: string
  nameAr: string
  nameEn: string
  lat: number
  lng: number
  prophet: string
  description: string
}

const locations: MapPin[] = [
  { id: 'makkah', nameAr: 'مكة المكرمة', nameEn: 'Makkah', lat: 21.4225, lng: 39.8262, prophet: 'إبراهيم, إسماعيل, محمد', description: 'مهد الرسالة الإسلامية ومولد خاتم الأنبياء' },
  { id: 'madina', nameAr: 'المدينة المنورة', nameEn: 'Madinah', lat: 24.5247, lng: 39.5692, prophet: 'محمد', description: 'مدينة النبي صلى الله عليه وسلم وفيها مسجده' },
  { id: 'jerusalem', nameAr: 'بيت المقدس', nameEn: 'Jerusalem', lat: 31.7683, lng: 35.2137, prophet: 'داود, سليمان, عيسى', description: 'الأرض المباركة وفيها المسجد الأقصى' },
  { id: 'egypt', nameAr: 'مصر', nameEn: 'Egypt', lat: 26.8206, lng: 30.8025, prophet: 'موسى, هارون, يوسف', description: 'أرض الكنانة حيث عاش موسى ويوسف' },
  { id: 'iraq', nameAr: 'العراق', nameEn: 'Iraq', lat: 33.3152, lng: 44.3661, prophet: 'آدم, إدريس, نوح, إبراهيم', description: 'أرض الرافدين مهد الحضارات' },
  { id: 'yemen', nameAr: 'اليمن', nameEn: 'Yemen', lat: 15.5527, lng: 48.5164, prophet: 'هود, صالح', description: 'أرض سبأ وحضارة العرب القدماء' },
  { id: 'syria', nameAr: 'الشام', nameEn: 'Levant', lat: 34.8021, lng: 38.9968, prophet: 'إبراهيم, لوط, إلياس, اليسع', description: 'أرض الشام المباركة' },
  { id: 'madyan', nameAr: 'مدين', nameEn: 'Madyan', lat: 28.1167, lng: 35.6167, prophet: 'شعيب, موسى', description: 'أرض مدين حيث لجأ موسى عليه السلام' },
]

interface TimelineEvent {
  year: string
  titleAr: string
  description: string
  prophet: string
}

const timelineEvents: TimelineEvent[] = [
  { year: 'قبل الخلق', titleAr: 'خلق آدم', description: 'خلق الله آدم من طين ونفخ فيه من روحه', prophet: 'آدم' },
  { year: 'قبل الطوفان', titleAr: 'نوح ودعوته', description: 'دعا نوح قومه 950 سنة', prophet: 'نوح' },
  { year: '2000 ق.م', titleAr: 'إبراهيم وبناء الكعبة', description: 'بناء الكعبة مع إسماعيل', prophet: 'إبراهيم' },
  { year: '1500 ق.م', titleAr: 'يوسف في مصر', description: 'قصة يوسف من الجب إلى العرش', prophet: 'يوسف' },
  { year: '1300 ق.م', titleAr: 'موسى وفرعون', description: 'خروج بني إسرائيل من مصر', prophet: 'موسى' },
  { year: '1000 ق.م', titleAr: 'داود وسليمان', description: 'الملك والنبوة لداود وسليمان', prophet: 'داود' },
  { year: '0', titleAr: 'ولادة عيسى', description: 'ولادة عيسى عليه السلام في بيت لحم', prophet: 'عيسى' },
  { year: '571 م', titleAr: 'مولد النبي صلى الله عليه وسلم', description: 'ولد النبي محمد في عام الفيل', prophet: 'محمد' },
  { year: '610 م', titleAr: 'نزول الوحي', description: 'نزول جبريل على النبي بالوحي', prophet: 'محمد' },
  { year: '632 م', titleAr: 'وفاة النبي', description: 'وفاة النبي صلى الله عليه وسلم', prophet: 'محمد' },
]

export default function MapsPage() {
  const [activeTab, setActiveTab] = useState<'maps' | 'timeline'>('maps')

  return (
    <>
      <Header title="الخرائط والخط الزمني" showBack showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="flex gap-2 mb-6 bg-surface-container rounded-xl p-1">
          <button
            onClick={() => setActiveTab('maps')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'maps'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            الخرائط
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'timeline'
                ? 'bg-primary text-on-primary shadow-sm'
                : 'text-on-surface-variant'
            }`}
          >
            الخط الزمني
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'maps' ? (
            <motion.div
              key="maps"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="bg-surface-container rounded-2xl p-4 mb-4">
                <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-amber-100/50 to-emerald-100/50 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 p-4">
                    <div className="w-full h-full relative border border-dashed border-outline-variant/50 rounded-lg">
                      {locations.map((loc) => {
                        const left = ((loc.lng + 20) / 80) * 100
                        const top = ((loc.lat - 10) / 40) * 100
                        return (
                          <div
                            key={loc.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                            style={{ left: `${left}%`, top: `${top}%` }}
                          >
                            <div className="w-4 h-4 bg-primary rounded-full border-2 border-white shadow-md cursor-pointer hover:scale-125 transition-transform" />
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                              <div className="bg-surface-container-high text-on-surface text-xs rounded-lg p-2 shadow-lg whitespace-nowrap">
                                <p className="font-bold">{loc.nameAr}</p>
                                <p className="text-on-surface-variant">{loc.prophet}</p>
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
                <p className="text-[10px] text-on-surface-variant text-center mt-2">
                  * خريطة تفاعلية - اضغط على النقاط لمعرفة المزيد (سيتم ربطها بـ Mapbox)
                </p>
              </div>

              <div className="space-y-2">
                {locations.map((loc) => (
                  <div key={loc.id} className="bg-surface-container rounded-xl p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0" />
                      <div>
                        <h4 className="text-sm font-medium text-on-surface">{loc.nameAr}</h4>
                        <p className="text-xs text-on-surface-variant">{loc.prophet}</p>
                      </div>
                    </div>
                    <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                      {loc.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="relative">
                <div className="absolute right-2 top-0 bottom-0 w-0.5 bg-primary/30" />
                <div className="space-y-4">
                  {timelineEvents.map((event, i) => (
                    <div key={i} className="relative pr-8">
                      <div className="absolute right-0 top-1 w-4 h-4 rounded-full bg-primary border-2 border-white shadow-sm" />
                      <div className="bg-surface-container rounded-xl p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-medium text-primary bg-primary-container px-2 py-0.5 rounded-full">
                            {event.year}
                          </span>
                        </div>
                        <h4 className="text-sm font-medium text-on-surface">{event.titleAr}</h4>
                        <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
                          {event.description}
                        </p>
                        <p className="text-[10px] text-primary mt-1">{event.prophet}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  )
}
