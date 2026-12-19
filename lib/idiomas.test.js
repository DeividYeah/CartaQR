import { describe, it, expect } from "vitest";
import { t, traducir, elegirIdioma } from "./idiomas";

describe("idiomas", () => {
  it("traduce platos y deja en español lo que no está en el diccionario", () => {
    expect(traducir("en", "Jamón")).toBe("Ham");
    expect(traducir("it", "Vino tinto")).toBe("Vino rosso");
    expect(traducir("fr", "Plato nuevo del panel")).toBe("Plato nuevo del panel");
    expect(traducir("es", "Jamón")).toBe("Jamón");
  });

  it("rellena los huecos de los textos y usa español si el idioma no existe", () => {
    expect(t("pt", "calcSueltas", { precio: "1,10 €" })).toContain("1,10 €");
    expect(t("de", "verCarta")).toBe("Ver la carta");
  });

  it("elige la cookie primero y si no el idioma del móvil", () => {
    expect(elegirIdioma("fr", "en-GB,en;q=0.9")).toBe("fr");
    expect(elegirIdioma(undefined, "pt-PT,pt;q=0.9")).toBe("pt");
    expect(elegirIdioma(undefined, "de-DE,de;q=0.9")).toBe("es");
  });
});
