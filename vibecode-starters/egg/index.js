const egg = require('egg');

egg
  .start({
    workers: 1,
    port: process.env.EGG_PORT || 3000,
    mode: 'single',
  })
  .then((app) => {
    app.listen(process.env.EGG_PORT || 3000);
    })
  .catch((err) => {
    console.error(err);
  });
