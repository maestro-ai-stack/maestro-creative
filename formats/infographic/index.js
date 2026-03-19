module.exports = {
  name: 'infographic',
  commands: {
    new: require('./commands').newInfographic,
    chart: require('./commands').chartCommand,
  },
  detect: (meta) => meta && meta.format === 'infographic',
};
