module.exports = {
  name: 'poster',
  commands: {
    new: require('./commands').newPoster,
    map: require('./commands').mapPoster,
  },
  detect: (meta) => meta && meta.format === 'poster',
};
