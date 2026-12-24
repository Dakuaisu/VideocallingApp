const PROBLEMS = {
  NotAllowedError: {
    title: "Your camera is blocked",
    body: "Allow the camera and microphone for this site in your browser, then try again.",
  },
  NotFoundError: {
    title: "No camera found",
    body: "Connect a camera and microphone, then try again.",
  },
  NotReadableError: {
    title: "Your camera is busy",
    body: "Another app is using it. Close that app, then try again.",
  },
  TypeError: {
    title: "This page can’t use your camera",
    body: "Browsers only allow it on secure pages. Open the app over HTTPS or on localhost.",
  },
};

const UNKNOWN = {
  title: "Your camera didn’t start",
  body: "Check that it’s connected and allowed, then try again.",
};

const describeCameraProblem = (status) =>
  ["off", "starting", "on"].includes(status) ? null : (PROBLEMS[status] ?? UNKNOWN);

export default describeCameraProblem;
