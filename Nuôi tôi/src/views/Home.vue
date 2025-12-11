<template>
  <div class="container">
    <Navigation />
    <div class="form-card welcome-card">
      <div class="form-header">
        <i class="fas fa-heart"></i>
        <h1>Nuôi Tôi</h1>
      </div>
      <p class="welcome-text">
        Chào mừng bạn đến với trang hỗ trợ của tôi!
      </p>
      <p class="sub-text">
        Hãy khám phá các form để tìm hiểu thêm về tôi và cách hỗ trợ tôi nhé!
      </p>
      <button @click="initData" class="btn-init" v-if="!hasData">
        <i class="fas fa-magic"></i> Tạo Dữ Liệu Mẫu
      </button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import Navigation from '../components/Navigation.vue'
import { getProfileData, getReasonsData, initSampleData } from '../data/storage.js'

export default {
  name: 'Home',
  components: {
    Navigation
  },
  setup() {
    const hasData = ref(false)

    const checkData = () => {
      hasData.value = !!(getProfileData() || getReasonsData())
    }

    const initData = () => {
      initSampleData()
      alert('Đã tạo dữ liệu mẫu thành công! Hãy khám phá các trang khác nhé!')
      checkData()
    }

    onMounted(() => {
      checkData()
    })

    return {
      hasData,
      initData
    }
  }
}
</script>

<style scoped>
.welcome-card {
  text-align: center;
  padding: 60px 30px;
}

.form-header {
  justify-content: center;
  border: none;
  margin-bottom: 30px;
}

.form-header i {
  font-size: 64px;
  color: var(--primary-color);
}

.form-header h1 {
  font-size: 48px;
  margin: 0;
}

.welcome-text {
  font-size: 20px;
  color: rgba(255, 255, 255, 0.95);
  margin: 30px 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.sub-text {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 30px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.btn-init {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  color: white;
  border: none;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 20px auto 0;
  box-shadow: var(--shadow);
}

.btn-init:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.btn-init i {
  font-size: 18px;
}
</style>

