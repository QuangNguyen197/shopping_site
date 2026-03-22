import { describe, it, expect, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Video from "../Video";

describe("Tests Pexels API call", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders video after fetch", async () => {
    const mockVideoData = {
      video_files: [{ link: "https://test-video-link.com" }],
    };

    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => mockVideoData,
    });

    render(<Video slide={0} setProgress={() => {}} />);

    const videoElement = await screen.findByTestId("video-element");

    expect(videoElement).toBeInTheDocument();
    expect(videoElement).toHaveAttribute("src", "https://test-video-link.com");
  });
});
