import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { LabPlayground } from "@/components/lab/lab-playground";
import { gsap } from "@/lib/gsap";
import { DEFAULT_LAB_SETTINGS, LAB_STORAGE_KEY, parseLabSettingsJson } from "@/lib/lab-settings";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("LabPlayground", () => {
  it("renderiza controles accesibles y el código inicial", () => {
    render(<LabPlayground />);

    expect(screen.getByLabelText("Duración")).toHaveValue("0.9");
    expect(screen.getByLabelText("Retardo")).toHaveValue("0.1");
    expect(screen.getByLabelText("Stagger")).toHaveValue("0.08");
    expect(screen.getByLabelText("Easing")).toHaveValue("power3.out");
    expect(screen.getByLabelText("Repeticiones")).toHaveValue("0");
    expect(screen.getByLabelText("Velocidad")).toHaveValue("1");
    expect(screen.getByLabelText("Yoyo (ida y vuelta)")).not.toBeChecked();

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText(/duration: 0\.9/)).toBeInTheDocument();
  });

  it("actualiza el código, aplica presets, persiste y restablece", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<LabPlayground />);

    fireEvent.change(screen.getByLabelText("Duración"), {
      target: { value: "1.5" },
    });
    await user.selectOptions(screen.getByLabelText("Easing"), "bounce.out");
    await user.selectOptions(screen.getByLabelText("Repeticiones"), "1");
    await user.click(screen.getByLabelText("Yoyo (ida y vuelta)"));
    await user.selectOptions(screen.getByLabelText("Velocidad"), "2");

    expect(screen.getByText(/duration: 1\.5/)).toBeInTheDocument();
    expect(screen.getByText(/ease: "bounce\.out"/)).toBeInTheDocument();
    expect(screen.getByText(/repeat: 1/)).toBeInTheDocument();
    expect(screen.getByText(/yoyo: true/)).toBeInTheDocument();
    expect(screen.getByText(/timeScale\(2\)/)).toBeInTheDocument();

    await waitFor(() => {
      const saved = parseLabSettingsJson(window.localStorage.getItem(LAB_STORAGE_KEY));
      expect(saved.duration).toBe(1.5);
      expect(saved.ease).toBe("bounce.out");
      expect(saved.repeat).toBe("1");
      expect(saved.yoyo).toBe(true);
      expect(saved.timeScale).toBe(2);
    });

    unmount();

    render(<LabPlayground />);
    await waitFor(() => {
      expect(screen.getByLabelText("Easing")).toHaveValue("bounce.out");
    });
    expect(screen.getByLabelText("Duración")).toHaveValue("1.5");
    expect(screen.getByLabelText("Yoyo (ida y vuelta)")).toBeChecked();

    await user.click(screen.getByRole("button", { name: "Elástico" }));
    expect(screen.getByLabelText("Easing")).toHaveValue("elastic.out(1, 0.5)");
    expect(screen.getByText(/repeat: 1/)).toBeInTheDocument();
    expect(screen.getByText(/yoyo: true/)).toBeInTheDocument();
    expect(screen.getByText(/timeScale\(1\)/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Elástico" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    const resetButtons = screen.getAllByRole("button", {
      name: "Restablecer",
    });
    await user.click(resetButtons[0]!);
    expect(screen.getByLabelText("Easing")).toHaveValue(DEFAULT_LAB_SETTINGS.ease);
    expect(screen.getByLabelText("Duración")).toHaveValue("0.9");
    expect(screen.getByLabelText("Yoyo (ida y vuelta)")).not.toBeChecked();
  });

  it("copia el código generado y da feedback accesible", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    render(<LabPlayground />);

    fireEvent.click(screen.getByRole("button", { name: "Copiar código generado" }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledTimes(1);
      expect(writeText.mock.calls[0]?.[0]).toContain("gsap.timeline");
    });
    expect(await screen.findByRole("button", { name: "Código copiado" })).toBeInTheDocument();
    expect(screen.getByText("Copiado")).toBeInTheDocument();
  });

  it("controla la reproducción y limpia la timeline al desmontar", async () => {
    const timelineSpy = vi.spyOn(gsap, "timeline");
    const user = userEvent.setup();
    const { unmount } = render(<LabPlayground />);

    await waitFor(() => {
      expect(timelineSpy.mock.results.length).toBeGreaterThanOrEqual(2);
    });
    const timeline = timelineSpy.mock.results.at(-1)?.value as gsap.core.Timeline | undefined;
    expect(timeline).toBeDefined();
    const killSpy = vi.spyOn(timeline!, "kill");

    await user.click(screen.getByRole("button", { name: "Reproducir animación" }));
    await user.click(screen.getByRole("button", { name: "Pausar animación" }));
    await user.click(screen.getByRole("button", { name: "Invertir animación" }));
    await user.click(screen.getByRole("button", { name: "Reiniciar animación" }));

    expect(timeline!.progress()).toBeGreaterThanOrEqual(0);

    unmount();
    expect(killSpy).toHaveBeenCalled();
  });
});
