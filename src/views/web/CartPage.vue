<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import { formatPrice } from '@/utils'

const router = useRouter()
const cartStore = useCartStore()
</script>

<template>
  <div class="cart-page">
    <div class="page-container">
      <h2 class="page-title">购物车</h2>

      <div v-if="cartStore.items.length === 0" class="cart-empty">
        <Empty description="购物车是空的">
          <template #action>
            <el-button type="primary" @click="router.push('/')">去逛逛</el-button>
          </template>
        </Empty>
      </div>

      <template v-else>
        <!-- 全选操作 -->
        <div class="cart-toolbar">
          <el-checkbox
            :model-value="cartStore.isAllChecked"
            :indeterminate="cartStore.checkedItems.length > 0 && !cartStore.isAllChecked"
            @change="cartStore.toggleAllCheck()"
          >
            全选
          </el-checkbox>
          <span>共 {{ cartStore.totalCount }} 件</span>
        </div>

        <!-- 商品列表 -->
        <div class="cart-list">
          <div v-for="item in cartStore.items" :key="`${item.productId}-${item.spec}`" class="cart-item">
            <el-checkbox
              :model-value="item.checked"
              @change="cartStore.toggleCheck(item.productId, item.spec)"
            />
            <el-image :src="item.productImage" class="item-image" fit="cover">
              <template #error>
                <div class="img-placeholder"><el-icon><Picture /></el-icon></div>
              </template>
            </el-image>
            <div class="item-info">
              <h3 class="item-name text-ellipsis-2">{{ item.productName }}</h3>
              <p class="item-spec" v-if="item.spec">{{ item.spec }}</p>
            </div>
            <div class="item-price">{{ formatPrice(item.price) }}</div>
            <el-input-number
              :model-value="item.quantity"
              :min="1"
              :max="item.stock"
              size="small"
              @change="(val) => cartStore.updateQuantity(item.productId, item.spec, val)"
            />
            <div class="item-total">{{ formatPrice(item.price * item.quantity) }}</div>
            <el-button text type="danger" icon="Delete" @click="cartStore.removeItem(item.productId, item.spec)" />
          </div>
        </div>

        <!-- 结算栏 -->
        <div class="cart-footer">
          <div class="footer-left">
            <el-checkbox
              :model-value="cartStore.isAllChecked"
              @change="cartStore.toggleAllCheck()"
            >
              全选
            </el-checkbox>
          </div>
          <div class="footer-center">
            <span>合计：<strong class="total-price">{{ formatPrice(cartStore.totalPrice) }}</strong></span>
          </div>
          <el-button
            type="primary"
            size="large"
            :disabled="cartStore.checkedItems.length === 0"
            @click="router.push('/order/confirm')"
          >
            结算 ({{ cartStore.checkedItems.length }})
          </el-button>
        </div>
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cart-page {
  padding-top: 24px;

  .page-title { margin: 0 0 20px; font-size: 22px; }
}

.cart-empty { padding: 80px 0; }

.cart-toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  background: var(--bg-white);
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  border-bottom: 1px solid var(--border-color);
  font-size: 14px;
  color: var(--text-secondary);
}

.cart-list {
  background: var(--bg-white);
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid var(--border-light);

  .item-image {
    width: 100px;
    height: 100px;
    border-radius: 8px;
    flex-shrink: 0;
    background: var(--bg-color);
  }

  .img-placeholder {
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-placeholder);
  }

  .item-info {
    flex: 1;
    min-width: 0;

    .item-name { margin: 0 0 4px; font-size: 14px; line-height: 1.3; }
    .item-spec { margin: 0; font-size: 12px; color: var(--text-secondary); }
  }

  .item-price {
    font-size: 14px;
    color: var(--danger-color);
    font-weight: 600;
    min-width: 70px;
  }

  .item-total {
    font-size: 16px;
    color: var(--danger-color);
    font-weight: 700;
    min-width: 80px;
    text-align: right;
  }
}

.cart-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: var(--bg-white);
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  margin-bottom: 24px;

  .total-price { font-size: 22px; color: var(--danger-color); }
}

@media (max-width: 768px) {
  .cart-item {
    flex-wrap: wrap;
    gap: 12px;

    .item-image { width: 80px; height: 80px; }
    .item-info { width: calc(100% - 120px); }
    .item-price, .item-total { min-width: auto; }
  }
}
</style>
