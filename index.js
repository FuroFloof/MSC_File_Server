const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 62010;

const server = http.createServer((req, res) => {
  if (req.url === '/file') {
    const filePath = path.join(__dirname, 'file.zip');

    // Check if the file exists
    fs.access(filePath, fs.constants.F_OK, (err) => {
      if (err) {
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.end('File not found');
        return;
      }

      // Get file stats for Content-Length header
      fs.stat(filePath, (err, stats) => {
        if (err) {
          res.writeHead(500, {'Content-Type': 'text/plain'});
          res.end('Internal Server Error');
          return;
        }

        res.writeHead(200, {
          'Content-Type': 'application/zip',
          'Content-Length': stats.size,
          'Content-Disposition': 'attachment; filename="file.zip"'
        });

        const readStream = fs.createReadStream(filePath);
        readStream.pipe(res);
      });
    });

  } else {
    res.writeHead(404, {'Content-Type': 'text/plain'});
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
