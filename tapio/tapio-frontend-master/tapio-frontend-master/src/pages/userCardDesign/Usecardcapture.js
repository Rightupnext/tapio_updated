import html2canvas from "html2canvas";

/**
 * Captures both front and back card DOM nodes as PNG blobs.
 *
 * @param {React.RefObject} frontRef - ref attached to the front card element
 * @param {React.RefObject} backRef  - ref attached to the back card element
 * @param {string}          side     - currently visible side ("front" | "back")
 * @returns {{ frontBlob: Blob, backBlob: Blob }}
 */
export async function captureCards(frontRef, backRef, side) {
  const captureOne = async (el, isHidden) => {
    let prev = null;

    if (isHidden) {
      prev = {
        position:     el.style.position,
        top:          el.style.top,
        left:         el.style.left,
        width:        el.style.width,
        height:       el.style.height,
        visibility:   el.style.visibility,
        overflow:     el.style.overflow,
        pointerEvents:el.style.pointerEvents,
        zIndex:       el.style.zIndex,
      };
      Object.assign(el.style, {
        position:      "fixed",
        top:           "-99999px",
        left:          "-99999px",
        width:         "520px",
        height:        "auto",
        visibility:    "visible",
        overflow:      "visible",
        pointerEvents: "none",
        zIndex:        "-9999",
      });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }

    const canvas = await html2canvas(el, {
      useCORS: true, allowTaint: true,
      backgroundColor: null, scale: 2, logging: false,
    });
    const blob = await new Promise((res) => canvas.toBlob((b) => res(b), "image/png"));

    if (prev) Object.assign(el.style, prev);
    return blob;
  };

  const frontBlob = await captureOne(frontRef.current, side !== "front");
  const backBlob  = await captureOne(backRef.current,  side !== "back");
  return { frontBlob, backBlob };
}