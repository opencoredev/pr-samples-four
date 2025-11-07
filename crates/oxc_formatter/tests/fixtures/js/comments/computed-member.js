prop[
  0
  /* shouldCast */
] = shouldCast;

let handler =
  props[handlerName = toHandlerKey(event)] || // also try camelCase event handler ([ref])
  props[handlerName = toHandlerKey(camelize(event))];
