export const debounceCallback = (delayMs) => {
  let timer = null;

  const cancel = () => {
    if (!timer) return;
    clearTimeout(timer);
    timer = null;
  };

  const run = (callback) => {
    cancel();
    timer = setTimeout(() => {
      timer = null;
      callback();
    }, delayMs);
  };

  return {
    run,
    cancel,
  };
};
