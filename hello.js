import express from 'express';

const app = express();

/*
GET - HÄMTA DATA

POST - LÄGG TILL DATA

PUT - UPDATERA DATA

DELETE - TA BORT DATA
*/
app.use(express.json());

let dbUsers = [];

app.get('/', (req, res) => {
  res.json({
    message: 'asdasd world',
  });
});

app.post('/users', (request, response) => {
  const { user } = request.body;

  if (!user) {
    response.status(400).json({
      message: 'Forgot user',
    });
  }

  dbUsers.push(user);

  console.log(dbUsers);

  response.status(201).json({
    message: user,
  });
});

app.put('/users', (request, response) => {
  const { oldName, newName } = request.body;

  const userIndex = dbUsers.findIndex((u) => u === oldName);

  if (userIndex !== -1) {
    dbUsers[userIndex] = newName;
    response.json({ message: `User updated from ${oldName} to ${newName}` });
    console.log(dbUsers);
  } else {
    response.status(404).json({ message: 'User not found' });
    console.log(dbUsers);
  }
});

app.listen(3000);
