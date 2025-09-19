import "./css/style.css";

import "./js/app";

// TODO: write your code in app.js

import ErrorRepository from "./ErrorRepository";

const errorRepo = new ErrorRepository();

errorRepo.addError(400, "Bad Request");
errorRepo.addError(401, "Unauthorized");
errorRepo.addError(403, "Forbidden");
errorRepo.addError(404, "Not Found");
errorRepo.addError(500, "Internal Server Error");

console.log(errorRepo.translate(404)); // 'Not Found'
console.log(errorRepo.translate(500)); // 'Internal Server Error'
console.log(errorRepo.translate(999)); // 'Unknown error'

function handleError(errorCode) {
  const message = errorRepo.translate(errorCode);
  console.log(`Error ${errorCode}: ${message}`);
}

handleError(401); // Error 401: Unauthorized
handleError(999); // Error 999: Unknown error
