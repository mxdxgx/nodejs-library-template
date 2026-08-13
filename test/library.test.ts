import { assert } from "chai";
import { ExampleComponent } from "../index";
import { BaseError } from "../error/BaseError";
import { ErrorCode } from "../error/ErrorCode";
import { ErrorMessage } from "../error/ErrorMessage";
import { NotIMplementedYet } from "../error/api/NotImplementedYet";
import { NotFound } from "../error/http/NotFound";
import { ServiceNotAvailable } from "../error/http/ServiceUnavailable";
import type { IApiError } from "../interface/IApiError";

class Detail implements IApiError {
  public addDetail(): void {}
  public addDetails(): void {}
}

const errorArguments = (): [string, string, string, IApiError[]] => [
  "code",
  "message",
  "target",
  [],
];

describe("library API", () => {
  it("exports a working example component from the package entry point", async () => {
    assert.equal(
      await new ExampleComponent().exampleOperation(),
      "Je suis un chevreuil.",
    );
  });

  it("builds an API error and appends individual and multiple details", () => {
    const error = new BaseError(...errorArguments());
    const first = new Detail();
    const second = new Detail();
    error.addDetail(first);
    error.addDetails([second]);
    assert.instanceOf(error, Error);
    assert.equal(error.code, "code");
    assert.equal(error.message, "message");
    assert.equal(error.target, "target");
    assert.deepEqual(error.details, [first, second]);
  });

  for (const ErrorType of [NotIMplementedYet, NotFound, ServiceNotAvailable]) {
    it(`constructs ${ErrorType.name} with API error fields`, () => {
      const error = new ErrorType(...errorArguments());
      assert.deepInclude(error, {
        code: "code",
        message: "message",
        target: "target",
        details: [],
      });
    });
  }

  it("provides stable error codes and messages", () => {
    assert.deepEqual(Object.keys(ErrorCode), [
      "NOT_FOUND_ERROR",
      "NOT_IMPLEMENTED_YET",
      "SERVICE_NOT_AVAILABLE",
    ]);
    assert.equal(ErrorMessage.NOT_FOUND_ERROR, "Resource could not be found");
    assert.match(ErrorMessage.NOT_IMPLEMENTED_YET, /not been implemented/);
    assert.match(ErrorMessage.SERVICE_NOT_AVAILABLE, /please retry later/);
  });
});
