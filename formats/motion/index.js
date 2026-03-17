module.exports = {
  name: 'motion',
  commands: {
    'from-slides': require('./commands').fromSlides,
    'from-poster': require('./commands').fromPoster,
    gif: require('./commands').gif,
    template: require('./commands').motionTemplate,
  },
  detect: (meta) => meta && meta.format === 'motion',
};
