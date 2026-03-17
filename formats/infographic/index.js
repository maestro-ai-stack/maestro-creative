module.exports = {
  name: 'infographic',
  commands: {
    new: require('./commands').newInfographic,
  },
  detect: (meta) => meta && meta.format === 'infographic',
};
