export function statusFinder(orderTime,deliveryTime) {
  const t0 = new Date(orderTime).getTime();
  const tEnd = new Date(deliveryTime).getTime();
  const now = Date.now();

  const total = tEnd - t0;
  const passed = now - t0;

  let progress = (passed / total);
  if (progress < 0) progress = 0;
  if (progress > 100) progress = 100;

  console.log("Progress:", progress);
  let progressPercent = progress * 100;

  let status = '';

  if (progressPercent < 30) {
    status = 'preparing'
  } else if (progressPercent < 90) {
    status = 'shipped'
  } else {
    status = 'delivered'
  }
 return {
  status,
  progressPercent
 }
  console.log(status)
} 