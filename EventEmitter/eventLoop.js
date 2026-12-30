// Experiment 1(c): event loop order of nextTick, setTimeout and setImmediate
console.log('1. Start (normal code runs first)');

// The order of setTimeout 0 and setImmediate can change between runs
setTimeout(() => console.log('setTimeout: timers phase'), 0);
setImmediate(() => console.log('setImmediate: check phase'));

process.nextTick(() => console.log('3. nextTick: runs before the event loop continues'));

console.log('2. End of normal code');
