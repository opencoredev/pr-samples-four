// Source: https://www.unicode.org/cldr/charts/32/summary/gu.html

var formatRelativeLocale = {
  lastWeek: "'પાછલા' eeee p", // CLDR [ref]
  yesterday: "'ગઈકાલે' p", // CLDR [ref]
  today: "'આજે' p", // CLDR [ref]
  tomorrow: "'આવતીકાલે' p", // CLDR [ref]
  nextWeek: 'eeee p', // CLDR [ref]
  other: 'P'
}

export default function formatRelative(token, _date, _baseDate, _options) {
  return formatRelativeLocale[token]
}
