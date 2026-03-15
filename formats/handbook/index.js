module.exports = {
  name: 'handbook',
  commands: {
    init: require('./commands').init,
    'add-chapter': require('./commands').addChapter,
  },
  detect: (meta) => !!meta.use_case,
};
