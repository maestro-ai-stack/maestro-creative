module.exports = {
  name: 'web',
  commands: {
    new: require('./commands').newWeb,
  },
  detect: (meta) => meta && meta.format === 'web',
};
