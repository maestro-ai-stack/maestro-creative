module.exports = {
  name: 'generative',
  commands: {
    new: require('./commands').newGenerative,
  },
  detect: (meta) => meta && meta.format === 'generative',
};
