module.exports = {
  name: 'logo',
  commands: {
    gen: require('./commands').genLogo,
    'from-image': require('./commands').fromImage,
    refine: require('./commands').refineLogo,
  },
  detect: (meta) => meta && meta.format === 'logo',
};
