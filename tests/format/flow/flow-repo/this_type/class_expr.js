/* @flow */
// issue [ref]

const Thing = class Thing {
  zark() {
    this.x = 123; // error: property not found (must be declared)
  }
};
