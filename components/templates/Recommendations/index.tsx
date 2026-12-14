import { MotionFadeInFromBottomWithScroll } from '@/components/motion/MotionFadeInFromBottomWithScroll'
import { MoreLink } from '@/components/parts/MoreLink'
import { RecommendationCard } from '@/components/parts/RecommendationCard'
import { SectionTitle } from '@/components/parts/SectionTitle'

// eslint-disable-next-line import/order
import { getTranslationInSSR } from '@/app/i18n/index'
import { LINKEDIN_RECOMMENDATIONS_URL, RECOMMENDATION_COUNT } from '@/utils/MtData'

type Props = {
  lng: string
}

export const Recommendations = async (props: Props) => {
  const { t } = await getTranslationInSSR(props.lng, 'main')
  const indexes = Array.from({ length: RECOMMENDATION_COUNT }, (_, i) => i)
  const note = t('recommendations.note', { defaultValue: '' })

  return (
    <section id="Recommendations">
      <MotionFadeInFromBottomWithScroll>
        <SectionTitle title="Recommendations" index="03" />
      </MotionFadeInFromBottomWithScroll>
      <MotionFadeInFromBottomWithScroll>
        <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {indexes.map((index) => (
            <RecommendationCard
              key={index}
              name={t(`recommendations.items.${index}.name`)}
              initials={t(`recommendations.items.${index}.initials`, { defaultValue: '' }) || undefined}
              role={t(`recommendations.items.${index}.role`)}
              company={t(`recommendations.items.${index}.company`)}
              text={t(`recommendations.items.${index}.text`)}
              note={note || undefined}
              showMoreLabel={t('recommendations.showMore')}
              showLessLabel={t('recommendations.showLess')}
            />
          ))}
        </div>
      </MotionFadeInFromBottomWithScroll>
      <MotionFadeInFromBottomWithScroll>
        <MoreLink href={LINKEDIN_RECOMMENDATIONS_URL} isATag>
          {t('recommendations.seeOnLinkedIn')}
        </MoreLink>
      </MotionFadeInFromBottomWithScroll>
    </section>
  )
}
