import buildFormatLongFn from '../../../_lib/buildFormatLongFn/index'

var dateFormats = {
  full: 'EEEE, do MMMM, y', // CLDR [ref]
  long: 'do MMMM, y', // CLDR [ref]
  medium: 'd MMM, y', // CLDR [ref]
  short: 'dd/MM/yyyy' // CLDR [ref]
}

var timeFormats = {
  full: 'h:mm:ss a zzzz', // CLDR [ref]
  long: 'h:mm:ss a z', // CLDR [ref]
  medium: 'h:mm:ss a', // CLDR [ref]
  short: 'h:mm a' // CLDR [ref]
}

var dateTimeFormats = {
  full: "{{date}} 'को' {{time}}", // CLDR [ref]
  long: "{{date}} 'को' {{time}}", // CLDR [ref]
  medium: '{{date}}, {{time}}', // CLDR [ref]
  short: '{{date}}, {{time}}' // CLDR [ref]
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
