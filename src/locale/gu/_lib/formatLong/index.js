import buildFormatLongFn from '../../../_lib/buildFormatLongFn/index'

//Source: https://www.unicode.org/cldr/charts/32/summary/gu.html
var dateFormats = {
  full: 'EEEE, d MMMM, y', // CLDR [ref]
  long: 'd MMMM, y', // CLDR [ref]
  medium: 'd MMM, y', // CLDR [ref]
  short: 'd/M/yy' // CLDR [ref]
}

var timeFormats = {
  full: 'hh:mm:ss a zzzz', // CLDR [ref]
  long: 'hh:mm:ss a z', // CLDR [ref]
  medium: 'hh:mm:ss a', // CLDR [ref]
  short: 'hh:mm a' // CLDR [ref]
}

var dateTimeFormats = {
  full: '{{date}} {{time}}', // CLDR [ref]
  long: '{{date}} {{time}}', // CLDR [ref]
  medium: '{{date}} {{time}}', // CLDR [ref]
  short: '{{date}} {{time}}' // CLDR [ref]
}

var formatLong = {
  date: buildFormatLongFn({
    formats: dateFormats,
    defaultWidth: 'full'
  }),

  time: buildFormatLongFn({
    formats: timeFormats,
    defaultWidth: 'full'
  }),

  dateTime: buildFormatLongFn({
    formats: dateTimeFormats,
    defaultWidth: 'full'
  })
}

export default formatLong
