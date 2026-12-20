# File Upload Studio

A responsive file upload application built with Node.js, Express.js, and Multer. It supports single-file and multiple-file uploads through separate forms and API routes.

## Features

- Upload one file or a batch of up to 10 files.
- Browse for files or drag and drop them into the upload area.
- Review and remove selected files before uploading.
- View upload results, including file names and sizes.
- Save uploaded files locally in the `uploads/` directory.
- Run automated tests for the upload routes.

## Getting started

### Requirements

Install Node.js 20 or newer, which includes npm.

### Installation

1. Download or clone this repository.
2. Open a terminal in the project folder.
3. Install the dependencies.

   ```sh
   npm install
   ```

4. Start the server.

   ```sh
   npm start
   ```

5. Open **http://localhost:3000** in your browser.

To use a different port, set the `PORT` environment variable before starting the server.

## Using the application

1. Choose **Single file** or **Multiple files**.
2. Browse for files or drag them into the corresponding area.
3. Review the selection. Use **Remove** to remove an item if needed.
4. Select the upload button.
5. Check **Upload activity** for the result.

Files are saved in `uploads/` using generated filenames. The response includes the original name, stored name, and size.

## API routes

Both routes accept `multipart/form-data`.

| Method | Route | Form field | Description |
| --- | --- | --- | --- |
| POST | `/upload/single` | `file` | Upload one file |
| POST | `/upload/multiple` | `files` | Upload up to 10 files |

The single route uses Multer's `single()` middleware. The multiple route uses `array()`. Successful responses contain a `message` and a `files` array.

## Run tests

```sh
npm test
```

The test checks single and multiple uploads, verifies saved files, and checks an empty submission. Test files are stored in a temporary directory.

## Project structure

```text
express-multer-upload/
├── public/
│   ├── index.html       Page layout
│   ├── style.css        Responsive styling
│   └── app.js           File selection and upload interactions
├── test/
│   └── upload.test.js   Automated upload test
├── uploads/
│   └── .gitkeep         Keeps the local directory in Git
├── server.js            Express app and Multer routes
├── package.json         Project commands and dependencies
├── package-lock.json    Dependency versions
└── .gitignore           Git exclusions
```

Installed dependencies and uploaded files are excluded from Git. This project is intended as a local assignment demonstration.
