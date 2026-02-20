require('./database');
const app = require('./app');

app.listen(app.get('puerto'), () => {
  console.log(app.get('nombreApp'));
  console.log('Puerto:', app.get('puerto'));
});
