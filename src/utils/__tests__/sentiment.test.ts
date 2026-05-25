import { describe, it, expect } from "vitest";
import { analyzeSentiment } from "../sentiment";

describe("analyzeSentiment", () => {
  it("should detect positive sentiment", () => {
    expect(analyzeSentiment("Muchas gracias por el excelente servicio")).toBe("positive");
    expect(analyzeSentiment("Me encanta este producto, es genial")).toBe("positive");
  });

  it("should detect negative sentiment", () => {
    expect(analyzeSentiment("Tengo un problema con mi pedido, llegó dañado")).toBe("negative");
    expect(analyzeSentiment("El servicio es muy lento y el producto es el peor")).toBe("negative");
  });

  it("should detect neutral sentiment", () => {
    expect(analyzeSentiment("Hola, ¿cuál es el precio?")).toBe("neutral");
    expect(analyzeSentiment("")).toBe("neutral");
  });

  it("should handle mixed sentiment by returning the dominant one", () => {
    // 2 positive, 1 negative -> positive
    expect(analyzeSentiment("Gracias por el excelente servicio, aunque llegó tarde")).toBe("positive");

    // 1 positive, 2 negative -> negative
    expect(analyzeSentiment("Gracias, pero el producto está roto y es muy lento")).toBe("negative");
  });
});
