import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const checkedItems = computed(() => items.value.filter(function(i) { return i.checked }))
  const totalCount = computed(() => items.value.reduce(function(s, i) { return s + i.quantity }, 0))
  const totalPrice = computed(function() {
    return checkedItems.value.reduce(function(s, i) { return s + i.price * i.quantity }, 0)
  })
  const isAllChecked = computed(function() {
    return items.value.length > 0 && items.value.every(function(i) { return i.checked })
  })

  function addItem(item) {
    const existing = items.value.find(function(i) {
      return i.productId === item.productId && i.spec === item.spec
    })
    if (existing) {
      existing.quantity = Math.min(existing.quantity + item.quantity, existing.stock)
    } else {
      items.value.push(Object.assign({}, item, { checked: true }))
    }
    saveToStorage()
  }

  function updateQuantity(productId, spec, quantity) {
    const item = items.value.find(function(i) {
      return i.productId === productId && i.spec === spec
    })
    if (item) {
      item.quantity = Math.max(1, Math.min(quantity, item.stock))
    }
    saveToStorage()
  }

  function toggleCheck(productId, spec) {
    const item = items.value.find(function(i) {
      return i.productId === productId && i.spec === spec
    })
    if (item) item.checked = !item.checked
    saveToStorage()
  }

  function toggleAllCheck() {
    const allChecked = isAllChecked.value
    items.value.forEach(function(i) { i.checked = !allChecked })
    saveToStorage()
  }

  function removeItem(productId, spec) {
    items.value = items.value.filter(function(i) {
      return !(i.productId === productId && i.spec === spec)
    })
    saveToStorage()
  }

  function clearChecked() {
    items.value = items.value.filter(function(i) { return !i.checked })
    saveToStorage()
  }

  function clearAll() {
    items.value = []
    saveToStorage()
  }

  function saveToStorage() {
    localStorage.setItem('cartItems', JSON.stringify(items.value))
  }

  function loadFromStorage() {
    const saved = localStorage.getItem('cartItems')
    if (saved) {
      try { items.value = JSON.parse(saved) } catch {}
    }
  }

  loadFromStorage()

  return {
    items, checkedItems, totalCount, totalPrice, isAllChecked,
    addItem, updateQuantity, toggleCheck, toggleAllCheck,
    removeItem, clearChecked, clearAll
  }
})