const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'pug');
app.use(express.urlencoded({ extended: true }));

// メッセージを一時的に保存する配列
const messages = [];

app.get('/', (req, res) => {
  res.render('index', { messages: messages });
});

app.post('/post', (req, res) => {
  const { name, content } = req.body;
  if (content) {
    messages.push({
      name: name || '名無し',
      content: content,
      time: new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })
    });
  }
  res.redirect('/');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});