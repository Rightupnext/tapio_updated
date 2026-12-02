
export const getDeviceImage = (images) => {
  const width = window.innerWidth;

  if (width < 640) return images.mobile.url;
  if (width < 1024) return images.tablet.url;
  return images.desktop.url;
};
