export function setupDirectives(app) {
  app.directive('permission', {
    mounted(el, binding) {
      const userInfo = localStorage.getItem('userInfo')
      if (!userInfo) {
        if (el.parentNode) el.parentNode.removeChild(el)
        return
      }
      const role = JSON.parse(userInfo).role
      const requiredRoles = binding.value
      if (requiredRoles && !requiredRoles.includes(role)) {
        if (el.parentNode) el.parentNode.removeChild(el)
      }
    }
  })

  app.directive('lazy', {
    mounted(el) {
      const src = el.getAttribute('data-src') || el.src
      el.style.opacity = '0'
      el.style.transition = 'opacity 0.3s'

      const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            el.src = src
            el.onload = function() { el.style.opacity = '1' }
            observer.unobserve(el)
          }
        })
      }, { threshold: 0.1 })

      observer.observe(el)
    }
  })

  app.directive('focus', {
    mounted(el) {
      const input = el.querySelector('input') || el.querySelector('textarea') || el
      if (input && input.focus) input.focus()
    }
  })

  app.directive('debounce', {
    mounted(el, binding) {
      let timer = null
      const delay = Number(binding.arg) || 500
      el.addEventListener('click', function() {
        if (timer) return
        timer = setTimeout(function() { timer = null }, delay)
      })
    }
  })
}