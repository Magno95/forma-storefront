import { expect, it } from "vitest";
import { consentRead } from "../../features/privacy/consent-slice";
import { makeStore } from "../../state/store";

it("isolates consent between store instances and supports revocation", () => {
  const first = makeStore();
  const second = makeStore();

  first.dispatch(consentRead("granted"));
  expect(first.getState().consent.choice).toBe("granted");
  expect(second.getState().consent.choice).toBeNull();

  first.dispatch(consentRead("denied"));
  expect(first.getState().consent.choice).toBe("denied");
});
