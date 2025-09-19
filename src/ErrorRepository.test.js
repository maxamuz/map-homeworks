// src/ErrorRepository.test.js
import ErrorRepository from "./ErrorRepository";

describe("ErrorRepository", () => {
  let errorRepository;

  beforeEach(() => {
    errorRepository = new ErrorRepository();
  });

  test("should create an empty error repository", () => {
    expect(errorRepository.errors.size).toBe(0);
  });

  test("should add error to repository", () => {
    errorRepository.addError(404, "Not Found");
    expect(errorRepository.errors.has(404)).toBe(true);
    expect(errorRepository.errors.get(404)).toBe("Not Found");
  });

  test("should translate existing error code", () => {
    errorRepository.addError(404, "Not Found");
    errorRepository.addError(500, "Internal Server Error");

    expect(errorRepository.translate(404)).toBe("Not Found");
    expect(errorRepository.translate(500)).toBe("Internal Server Error");
  });

  test("should return Unknown error for non-existing code", () => {
    expect(errorRepository.translate(404)).toBe("Unknown error");
    expect(errorRepository.translate(999)).toBe("Unknown error");
  });

  test("should handle multiple error codes", () => {
    const errors = [
      [100, "Continue"],
      [200, "OK"],
      [301, "Moved Permanently"],
      [400, "Bad Request"],
      [503, "Service Unavailable"],
    ];

    errors.forEach(([code, message]) => {
      errorRepository.addError(code, message);
    });

    expect(errorRepository.errors.size).toBe(5);

    errors.forEach(([code, message]) => {
      expect(errorRepository.translate(code)).toBe(message);
    });
  });

  test("should override existing error code", () => {
    errorRepository.addError(404, "Not Found");
    expect(errorRepository.translate(404)).toBe("Not Found");

    errorRepository.addError(404, "Page Not Found");
    expect(errorRepository.translate(404)).toBe("Page Not Found");
  });

  test("should handle zero error code", () => {
    errorRepository.addError(0, "Success");
    expect(errorRepository.translate(0)).toBe("Success");
  });

  test("should handle negative error codes", () => {
    errorRepository.addError(-1, "Custom Error");
    expect(errorRepository.translate(-1)).toBe("Custom Error");
  });
});
