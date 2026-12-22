import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { expect, it } from "vitest";
import { useUnitPayment } from "./UnitPayment";

function render(value: string) {
  function Form() {
    return useUnitPayment(value).fields;
  }
  return renderToStaticMarkup(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(Form),
    ),
  );
}
it("opens with no payment selected, no debtor field and no amount entered", () => {
  const html = render("951.92");
  expect(html.match(/type="radio"/g)).toHaveLength(2);
  expect(html).not.toContain('checked=""');
  expect(html).not.toContain("اسم المدين");
  expect(html).toContain('value=""');
  expect(html).toContain('placeholder="1047"');
});
it("rounds the 10% suggestion up at half and leaves an empty transfer without a suggestion", () => {
  expect(render("125")).toContain('placeholder="138"');
  expect(render("")).toContain('placeholder=""');
});
