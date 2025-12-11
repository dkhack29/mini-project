<template>
  <div class="container cash-page">
    <Navigation />
    <div class="form-card">
      <div class="form-header">
        <i class="fas fa-qrcode"></i>
        <h2>Chuyển Tiền Hỗ Trợ</h2>
      </div>
      <div v-if="paymentData" class="payment-display">
        <div class="qr-card-wrapper">
          <div class="qr-info-box">
            <div class="qr-info-item" v-if="paymentData.bank">
              <label><i class="fas fa-bank"></i> Ngân hàng:</label>
              <span>{{ paymentData.bank }}</span>
            </div>
            <div class="qr-info-item">
              <label><i class="fas fa-credit-card"></i> Số tài khoản:</label>
              <span>{{ paymentData.accountNumber }}</span>
            </div>
            <div class="qr-info-item">
              <label><i class="fas fa-user"></i> Chủ tài khoản:</label>
              <span>{{ paymentData.accountName }}</span>
            </div>
            <div class="qr-info-item">
              <label><i class="fas fa-comment"></i> Nội dung:</label>
              <span>{{ paymentData.transferContent || 'Nuôi tôi' }}</span>
            </div>
          </div>
          <div class="qr-image-container">
            <img src="/qr.jpg" alt="QR Code" class="qr-image" />
          </div>
        </div>
      </div>
      <div v-else class="no-data">
        <p><i class="fas fa-info-circle"></i> Chưa có thông tin chuyển khoản</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import Navigation from '../src/components/Navigation.vue'
import { getPaymentData, initSampleData, savePaymentData } from '../src/data/storage.js'

export default {
  name: 'Cash',
  components: {
    Navigation
  },
  setup() {
    const paymentData = ref(null)

    const loadData = () => {
      // Luôn khởi tạo dữ liệu mẫu để đảm bảo có dữ liệu mới nhất
      initSampleData()
      let saved = getPaymentData()
      
      // Đảm bảo có dữ liệu
      if (!saved) {
        saved = {
          bank: 'MB Bank',
          accountNumber: '00169999999',
          accountName: 'Do Khanh Duy',
          transferContent: 'doante để nuôi bé duy tùy tâm, 1 tâm = 500k',
          amount: ''
        }
        savePaymentData(saved)
      }
      
      paymentData.value = saved
    }

    onMounted(() => {
      loadData()
    })

    return {
      paymentData
    }
  }
}
</script>

<style scoped>
.cash-page :deep(.nav-container) {
  margin-bottom: 15px !important;
  padding: 15px !important;
  background: rgba(255, 255, 255, 0.25) !important;
  backdrop-filter: blur(10px) !important;
  -webkit-backdrop-filter: blur(10px) !important;
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37) !important;
}

.cash-page .form-card {
  padding: 20px !important;
  background: rgba(255, 255, 255, 0.25) !important;
  backdrop-filter: blur(10px) !important;
  -webkit-backdrop-filter: blur(10px) !important;
  border: 1px solid rgba(255, 255, 255, 0.3) !important;
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37) !important;
}

.cash-page .form-header {
  margin-bottom: 20px !important;
  padding-bottom: 15px !important;
}

.payment-display {
  padding: 0;
  margin-top: 0;
}

.qr-card-wrapper {
  display: flex;
  flex-direction: row;
  gap: 30px;
  align-items: flex-start;
  max-width: 1000px;
  margin: 0 auto;
  margin-top: 0;
}

.qr-info-box {
  flex: 1.2;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 20px 25px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-left: 4px solid rgba(99, 102, 241, 0.6);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  display: flex;
  flex-direction: column;
  align-self: flex-start;
}

.qr-image-container {
  flex: 0.8;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: 12px;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  min-width: 0;
  max-width: 300px;
  align-self: flex-start;
}

.qr-image {
  width: 100%;
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  display: block;
}

.qr-info-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
}

.qr-info-item:last-child {
  margin-bottom: 0;
}

.qr-info-item label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.qr-info-item label i {
  font-size: 16px;
  color: rgba(99, 102, 241, 0.9);
}

.qr-info-item span {
  color: rgba(255, 255, 255, 0.95);
  font-size: 16px;
  font-weight: 500;
  padding-left: 24px;
  word-break: break-word;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.no-data {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-secondary);
}

.no-data i {
  font-size: 48px;
  margin-bottom: 15px;
  display: block;
  color: var(--primary-light);
}

.no-data p {
  font-size: 18px;
}

@media (max-width: 768px) {
  .qr-card-wrapper {
    flex-direction: column;
    gap: 20px;
    max-width: 100%;
  }
  
  .qr-info-box {
    width: 100%;
    padding: 20px;
  }
  
  .qr-image-container {
    width: 100%;
    padding: 15px;
  }
  
  .qr-info-item span {
    font-size: 15px;
  }
}
</style>

