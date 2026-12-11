/**
 * Returns the number of years since the start date.(2020-06-01)
 */
export const getExperienceYears = () => {
  const startDate = new Date('2020-06-01')
  const now = new Date()

  const yearDiff = now.getFullYear() - startDate.getFullYear()
  const monthDiff = now.getMonth() - startDate.getMonth()
  const dayDiff = now.getDate() - startDate.getDate()

  const blankPeriod = 12

  let totalMonths = yearDiff * 12 + monthDiff - blankPeriod
  if (dayDiff < 0) {
    totalMonths -= 1
  }

  // Floor so the copy can say "5+ years" / "5年以上"
  return Math.floor(totalMonths / 12)
}
