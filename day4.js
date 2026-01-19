import fs from 'fs';

const content = `Name: Zara
Node Version: ${process.version}`;

fs.writeFile('info.txt', content, (err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log('File written successfully');

  fs.readFile('info.txt', 'utf8', (err, data) => {
    if (err) {
      console.log(err);
      return;
    }
    console.log('File Content:');
    console.log(data);
  });
});

// We prefer async fs methods because they do not block the main thread.
// Async methods allow Node.js to handle other requests while the file operation is running, which improves performance and scalability.