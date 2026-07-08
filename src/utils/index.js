export function formatPrice(price) {
  return '¥' + price.toFixed(2)
}

export function formatDate(date, fmt) {
  if (!fmt) fmt = 'YYYY-MM-DD HH:mm:ss'
  const d = new Date(date)
  function pad(n) { return n.toString().padStart(2, '0') }
  return fmt
    .replace('YYYY', d.getFullYear().toString())
    .replace('MM', pad(d.getMonth() + 1))
    .replace('DD', pad(d.getDate()))
    .replace('HH', pad(d.getHours()))
    .replace('mm', pad(d.getMinutes()))
    .replace('ss', pad(d.getSeconds()))
}

export const orderStatusMap = {
  all: '全部',
  pending_pay: '待付款',
  pending_ship: '待发货',
  pending_receive: '待收货',
  completed: '已完成',
  cancelled: '已取消'
}

export const orderStatusTypeMap = {
  all: '',
  pending_pay: 'warning',
  pending_ship: 'primary',
  pending_receive: 'info',
  completed: 'success',
  cancelled: 'danger'
}

export function debounce(fn, delay) {
  if (!delay) delay = 300
  let timer
  return function () {
    const context = this
    const args = arguments
    clearTimeout(timer)
    timer = setTimeout(function() { fn.apply(context, args) }, delay)
  }
}

export function throttle(fn, delay) {
  if (!delay) delay = 300
  let last = 0
  return function () {
    const now = Date.now()
    if (now - last >= delay) {
      last = now
      fn.apply(this, arguments)
    }
  }
}

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}