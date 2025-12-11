<template>
  <div class="container">
    <Navigation />
    <div class="form-card">
      <div class="form-header">
        <i class="fas fa-heart"></i>
        <h2>Lý Do Nên Nuôi Tôi</h2>
      </div>
      <div v-if="reasonsData" class="reasons-display">
        <div class="section-box" v-if="advantagesList.length > 0">
          <h3><i class="fas fa-thumbs-up"></i> Ưu Điểm</h3>
          <ul class="reason-list">
            <li v-for="(advantage, index) in advantagesList" :key="index" class="reason-item">
              <i class="fas fa-check-circle"></i> {{ advantage }}
            </li>
          </ul>
        </div>

        <div class="section-box" v-if="disadvantagesList.length > 0">
          <h3><i class="fas fa-thumbs-down"></i> Nhược Điểm</h3>
          <ul class="reason-list">
            <li v-for="(disadvantage, index) in disadvantagesList" :key="index" class="reason-item">
              <i class="fas fa-times-circle"></i> {{ disadvantage }}
            </li>
          </ul>
        </div>

        <div class="section-box" v-if="reasonsData.transparency">
          <h3><i class="fas fa-eye"></i> Tính Minh Bạch</h3>
          <p class="reason-text">{{ reasonsData.transparency }}</p>
        </div>

        <div class="section-box" v-if="reasonsData.credibility">
          <h3><i class="fas fa-shield-alt"></i> Độ Uy Tín</h3>
          <p class="reason-text">{{ reasonsData.credibility }}</p>
        </div>

        <div class="section-box" v-if="commitmentsList.length > 0">
          <h3><i class="fas fa-handshake"></i> Cam Kết</h3>
          <ul class="reason-list">
            <li v-for="(commitment, index) in commitmentsList" :key="index" class="reason-item">
              <i class="fas fa-handshake"></i> {{ commitment }}
            </li>
          </ul>
        </div>
      </div>
      <div v-else class="no-data">
        <p><i class="fas fa-info-circle"></i> Chưa có dữ liệu lý do</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import Navigation from '../src/components/Navigation.vue'
import { getReasonsData, initSampleData } from '../src/data/storage.js'

export default {
  name: 'AboutMe',
  components: {
    Navigation
  },
  setup() {
    const reasonsData = ref(null)

    const advantagesList = computed(() => {
      if (!reasonsData.value || !reasonsData.value.advantages) return []
      return reasonsData.value.advantages.filter(adv => adv && adv.trim() !== '')
    })

    const disadvantagesList = computed(() => {
      if (!reasonsData.value || !reasonsData.value.disadvantages) return []
      return reasonsData.value.disadvantages.filter(dis => dis && dis.trim() !== '')
    })

    const commitmentsList = computed(() => {
      if (!reasonsData.value || !reasonsData.value.commitments) return []
      return reasonsData.value.commitments.filter(com => com && com.trim() !== '')
    })

    const loadData = () => {
      let saved = getReasonsData()
      // Nếu chưa có dữ liệu, khởi tạo dữ liệu mẫu
      if (!saved) {
        initSampleData()
        saved = getReasonsData()
      }
      if (saved) {
        reasonsData.value = saved
      }
    }

    onMounted(() => {
      loadData()
    })

    return {
      reasonsData,
      advantagesList,
      disadvantagesList,
      commitmentsList
    }
  }
}
</script>

<style scoped>
.reasons-display {
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  gap: 25px;
}

/* Section box - glassmorphism style giống info-item */
.section-box {
  width: 100%;
  padding: 20px;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-left: 4px solid rgba(99, 102, 241, 0.6);
  box-shadow: 0 4px 16px 0 rgba(31, 38, 135, 0.2);
  box-sizing: border-box;
}

.section-box h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 15px;
  font-size: 18px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  padding-bottom: 10px;
}

.section-box h3 i {
  font-size: 20px;
  color: rgba(99, 102, 241, 0.9);
}

.reason-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.reason-item {
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.95);
  font-size: 15px;
  line-height: 1.6;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.reason-item:last-child {
  border-bottom: none;
}

.reason-item i {
  margin-top: 4px;
  flex-shrink: 0;
}

.reason-item .fa-check-circle {
  color: rgba(16, 185, 129, 0.9);
}

.reason-item .fa-times-circle {
  color: rgba(236, 72, 153, 0.9);
}

.reason-item .fa-handshake {
  color: rgba(99, 102, 241, 0.9);
}

.reason-text {
  color: rgba(255, 255, 255, 0.95);
  font-size: 15px;
  line-height: 1.8;
  white-space: pre-wrap;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.no-data {
  text-align: center;
  padding: 40px 20px;
  color: rgba(255, 255, 255, 0.7);
}

.no-data i {
  font-size: 48px;
  margin-bottom: 15px;
  display: block;
  color: rgba(129, 140, 248, 0.8);
}

.no-data p {
  font-size: 18px;
}
</style>

