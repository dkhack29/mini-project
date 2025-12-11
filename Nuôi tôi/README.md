# Nuôi Tôi - Vue.js Project

Dự án web đơn giản sử dụng Vue.js 3 + Vite để tạo một trang web giới thiệu bản thân và nhận hỗ trợ. Dự án này được làm **cho vui và phục vụ mục đích học tập**, giúp tìm hiểu về Vue.js, Vue Router, localStorage, và thiết kế UI với glassmorphism.

## 📋 Mục Đích Dự Án

- **Học tập**: Tìm hiểu và thực hành Vue.js 3, Vue Router, Composition API
- **UI/UX**: Áp dụng glassmorphism (liquid glass) design
- **Vui vẻ**: Tạo một trang web giới thiệu bản thân một cách thú vị
- **Thực hành**: Làm quen với Vite, localStorage, component-based architecture

## 🛠️ Yêu Cầu Môi Trường

### Cần Có:
- **Node.js**: >= 16.x (khuyến nghị >= 18.x)
- **npm**: >= 7.x (đi kèm với Node.js)
- **Code Editor**: VS Code, WebStorm, hoặc bất kỳ editor nào hỗ trợ Vue.js

### Kiểm Tra Version:
```bash
node --version
npm --version
```

## 📦 Cài Đặt Môi Trường

### 1. Cài Đặt Node.js
- Truy cập: https://nodejs.org/
- Download và cài đặt bản LTS (Long Term Support)
- Restart terminal sau khi cài đặt

### 2. Clone hoặc Download Dự Án
```bash
# Nếu có Git
git clone <repository-url>
cd "Nuôi tôi"

# Hoặc giải nén file ZIP và vào thư mục
cd "Nuôi tôi"
```

### 3. Cài Đặt Dependencies
```bash
# Từ root folder (D:\mini project)
npm run install:all

# Hoặc từ folder Nuôi tôi
cd "Nuôi tôi"
npm install
```

Dependencies sẽ được cài đặt vào thư mục `node_modules/`.

## 🚀 Cách Chạy Dự Án

### Development Mode
```bash
# Từ root folder
npm run dev

# Hoặc từ folder Nuôi tôi
cd "Nuôi tôi"
npm run dev
```

Ứng dụng sẽ chạy tại: **http://localhost:3000**

### Build Production
```bash
npm run build
```

File build sẽ được tạo trong thư mục `dist/`

### Preview Production Build
```bash
npm run preview
```

## 📁 Cấu Trúc Thư Mục

```
Nuôi tôi/
│
├── 📁 public/                    # Static assets (ảnh, file tĩnh)
│   ├── qr.jpg                   # Ảnh QR code chuyển khoản
│   └── about-me.jpg/png         # Ảnh giới thiệu
│
├── 📁 src/                       # Source code chính
│   │
│   ├── 📁 assets/               # CSS và assets
│   │   └── styles.css           # Global styles (glassmorphism theme)
│   │
│   ├── 📁 components/           # Vue components tái sử dụng
│   │   ├── Navigation.vue       # Component điều hướng (navbar)
│   │   └── Footer.vue           # Footer với bản quyền
│   │
│   ├── 📁 data/                 # Dữ liệu và configuration
│   │   ├── index.js             # Router configuration
│   │   ├── sampleData.js        # Dữ liệu mẫu (profile, reasons, payment)
│   │   └── storage.js           # Utilities cho localStorage
│   │
│   ├── 📁 views/                # Vue pages/views
│   │   └── Home.vue             # Trang chủ
│   │
│   ├── App.vue                  # Root component
│   └── main.js                  # Entry point
│
├── 📁 Profile/                  # View Profile (bên ngoài src)
│   └── Profile.vue              # Trang "Về Tôi"
│
├── 📁 About-me/                 # View AboutMe (bên ngoài src)
│   └── AboutMe.vue              # Trang "Lý Do"
│
├── 📁 Cash/                     # View Cash (bên ngoài src)
│   └── Cash.vue                 # Trang "Chuyển Tiền"
│
├── index.html                   # HTML template chính
├── vite.config.js               # Vite configuration
├── package.json                 # Dependencies & scripts
├── .gitignore                   # Git ignore rules
└── README.md                    # File này

```

## 📄 Các Form và Trang

### 1. 🏠 Trang Chủ (`/`)
- **Component**: `src/views/Home.vue`
- **Chức năng**:
  - Chào mừng người dùng
  - Nút "Tạo Dữ Liệu Mẫu" để khởi tạo dữ liệu
  - Hiển thị thông báo khi đã có dữ liệu

### 2. 👤 Về Tôi (`/profile`)
- **Component**: `Profile/Profile.vue`
- **Nội dung hiển thị**:
  - Tên, tuổi, địa chỉ
  - Nghề nghiệp, học vấn
  - Sở thích
  - Kỹ năng (hiển thị dạng tags)
  - Tình trạng tài chính
  - Giới thiệu về bản thân (bio)
  - Ảnh cá nhân (`about-me.jpg` hoặc `about-me.png`)
  - Liên hệ (link Facebook)

### 3. 💝 Lý Do (`/about-me`)
- **Component**: `About-me/AboutMe.vue`
- **Nội dung hiển thị**:
  - **Ưu điểm**: Danh sách các điểm mạnh
  - **Nhược điểm**: Danh sách các điểm yếu (hài hước)
  - **Tính minh bạch**: Cam kết minh bạch về việc sử dụng tiền
  - **Độ uy tín**: Thông tin để tạo niềm tin
  - **Cam kết**: Các cam kết cụ thể

### 4. 💰 Chuyển Tiền (`/cash`)
- **Component**: `Cash/Cash.vue`
- **Nội dung hiển thị**:
  - Tên ngân hàng (MB Bank)
  - Số tài khoản
  - Chủ tài khoản
  - Nội dung chuyển tiền
  - Mã QR code (`qr.jpg`)

## 🎨 Tính Năng

### UI/UX
- **Glassmorphism Design**: Hiệu ứng kính mờ hiện đại với backdrop-filter
- **Responsive**: Tương thích mobile và desktop
- **Theme**: Nền xám với glassmorphism nổi bật
- **Icons**: Font Awesome icons

### Chức Năng
- **LocalStorage**: Lưu trữ dữ liệu trên browser
- **Vue Router**: Điều hướng giữa các trang
- **Vue 3 Composition API**: Sử dụng `setup()`, `ref`, `computed`, `onMounted`
- **Dynamic Data**: Dữ liệu mẫu có thể khởi tạo tự động

## 📚 Công Nghệ Sử Dụng

- **Vue.js 3.4.0**: JavaScript framework
- **Vue Router 4.2.5**: Client-side routing
- **Vite 5.0.0**: Build tool và dev server (siêu nhanh!)
- **Font Awesome**: Icons (CDN)
- **CSS3**: Glassmorphism, Flexbox, Grid

## 💾 Quản Lý Dữ Liệu

### Dữ Liệu Mẫu
- Được định nghĩa trong: `src/data/sampleData.js`
- Bao gồm:
  - `sampleProfile`: Thông tin cá nhân
  - `sampleReasons`: Lý do cần hỗ trợ
  - `samplePayment`: Thông tin chuyển khoản

### Storage
- Sử dụng `localStorage` để lưu:
  - `profileData`: Dữ liệu profile
  - `reasonsData`: Dữ liệu lý do
  - `paymentData`: Dữ liệu payment
- Utilities trong: `src/data/storage.js`

## 🔧 Scripts NPM

```json
{
  "dev": "vite",              // Chạy dev server
  "build": "vite build",      // Build production
  "preview": "vite preview"   // Preview build
}
```

## 📝 Lưu Ý

1. **Ảnh tĩnh**: Đặt trong folder `public/` để Vite serve đúng cách
   - `public/qr.jpg` - Mã QR chuyển khoản
   - `public/about-me.jpg` hoặc `public/about-me.png` - Ảnh cá nhân

2. **localStorage**: 
   - Dữ liệu được lưu trên browser
   - Có thể xóa bằng DevTools để reset
   - Vào Console: `localStorage.clear()`

3. **Port**: 
   - Mặc định chạy tại port 3000
   - Có thể thay đổi trong `vite.config.js`

4. **Browser Support**:
   - Glassmorphism cần backdrop-filter support
   - Chrome, Firefox, Edge (phiên bản mới) đều hỗ trợ tốt

## 🎯 Mục Đích Học Tập

Dự án này giúp học:
- ✅ Vue.js 3 Composition API
- ✅ Vue Router (routing, navigation)
- ✅ Component architecture
- ✅ State management với localStorage
- ✅ CSS advanced (glassmorphism, backdrop-filter)
- ✅ Vite build tool
- ✅ Responsive design
- ✅ Modern JavaScript (ES6+)

## 📞 Thông Tin Liên Hệ

- **Facebook**: https://www.facebook.com/duy.anh.395013
- **Dự án**: Chỉ để học tập và giải trí 😄

## 📄 License

MIT License - Tự do sử dụng cho mục đích học tập.

---

**Lưu ý**: Đây là dự án học tập, không phải trang web thương mại. Tất cả chỉ để vui và học hỏi! 🎉

