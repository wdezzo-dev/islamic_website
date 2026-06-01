import Header from '@/components/layout/Header'
import ProphetCard from '@/components/ui/ProphetCard'
import { PROPHETS } from '@/lib/constants'

const descriptions: Record<string, string> = {
  adam: 'أول البشر وأول الأنبياء، خلقه الله من طين ونفخ فيه من روحه',
  idris: 'رفعه الله مكاناً علياً، وكان صديقاً نبياً',
  nuh: 'أمره الله بدعوة قومه فلبث فيهم ألف سنة إلا خمسين عاماً',
  hud: 'أرسله الله إلى قوم عاد الذين كانوا أصحاب حضارة قوية',
  salih: 'أرسله الله إلى ثمود الذين كانوا ينحتون الجبال بيوتاً',
  ibrahim: 'خليل الله، بنى الكعبة مع إسماعيل وأمره الله بذبح ابنه',
  lut: 'أرسله الله إلى قوم لوط الذين كانوا يأتون الفاحشة',
  ismail: 'ابن إبراهيم، الذبيح، ساعد أباه في بناء الكعبة',
  ishaq: 'ابن إبراهيم من سارة، أبو يعقوب',
  yaqub: 'إسرائيل الله، أبو الأسباط الاثني عشر',
  yusuf: 'ابن يعقوب، صاحب الجب والعرش، أحسن القصص',
  ayyub: 'ضرب المثل في الصبر على البلاء والمرض',
  shuayb: 'أرسله الله إلى أهل مدين وأصحاب الأيكة',
  musa: 'كليم الله، أرسله إلى فرعون وبني إسرائيل',
  harun: 'أخو موسى، أرسله الله معه إلى فرعون',
  dawud: 'قتل جالوت، وآتاه الله الملك والنبوة',
  sulayman: 'ابن داود، آتاه الله ملكاً لا ينبغي لأحد من بعده',
  ilyas: 'أرسله الله إلى قومه يعبدون بعل',
  alyasa: 'تابع دعوة إلياس، نبي من أنبياء بني إسرائيل',
  yunus: 'صاحب الحوت، أرسله الله إلى أهل نينوى',
  dhulkifl: 'نبي من أنبياء بني إسرائيل، كان صابراً',
  zakariyya: 'نبي من أنبياء بني إسرائيل، كفل مريم',
  yahya: 'ابن زكريا، سيداً وحصوراً',
  isa: 'كلمة الله ألقاها إلى مريم، نبي من أولي العزم',
  muhammad: 'خاتم الأنبياء والمرسلين، صلى الله عليه وسلم',
}

export default function ProphetsPage() {
  return (
    <>
      <Header title="فهرس قصص الأنبياء" showBack showSearch />
      <main className="px-4 pt-4 pb-6">
        <div className="grid grid-cols-2 gap-3">
          {PROPHETS.map((prophet, i) => (
            <ProphetCard
              key={prophet.id}
              id={prophet.id}
              nameAr={prophet.nameAr}
              nameEn={prophet.nameEn}
              description={descriptions[prophet.id] || `قصة ${prophet.nameAr} عليه السلام`}
              index={i}
            />
          ))}
        </div>
      </main>
    </>
  )
}
