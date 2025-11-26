export function debounce(func: Function, delay: number) {
  let timer: any;

  return function (...args: any[]) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      func(...args);
    }, delay);
  };
}
