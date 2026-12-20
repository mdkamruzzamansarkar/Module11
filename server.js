const express = require('express');
const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');

function createApp(uploadDirectory = path.join(__dirname, 'uploads')) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
  const upload = multer({ dest: uploadDirectory });
  const app = express();

  app.use(express.static(path.join(__dirname, 'public')));

  function fileDetails(file) {
    return {
      name: file.originalname,
      storedName: file.filename,
      size: file.size
    };
  }

  app.post('/upload/single', upload.single('file'), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: 'Please choose a file.' });
    }
    res.json({ message: 'File uploaded successfully.', files: [fileDetails(req.file)] });
  });

  app.post('/upload/multiple', upload.array('files', 10), (req, res) => {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'Please choose at least one file.' });
    }
    res.json({
      message: `${req.files.length} file(s) uploaded successfully.`,
      files: req.files.map(fileDetails)
    });
  });

  app.use((error, req, res, next) => {
    if (error instanceof multer.MulterError) {
      return res.status(400).json({ message: error.message });
    }
    console.error(error);
    res.status(500).json({ message: 'Upload failed. Please try again.' });
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, () => console.log(`Open http://localhost:${port}`));
}

module.exports = { createApp };
