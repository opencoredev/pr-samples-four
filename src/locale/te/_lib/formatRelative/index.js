// Source: https://www.unicode.org/cldr/charts/32/summary/te.html

var formatRelativeLocale = {
  lastWeek: "'గత' eeee p", // CLDR [ref]
  yesterday: "'నిన్న' p", // CLDR [ref]
  today: "'ఈ రోజు' p", // CLDR [ref]
  tomorrow: "'రేపు' p", // CLDR [ref]
  nextWeek: "'తదుపరి' eeee p", // CLDR [ref]
  other: 'P'
}

export default function formatRelative(token, _date, _baseDate, _options) {
  return formatRelativeLocale[token]
}
