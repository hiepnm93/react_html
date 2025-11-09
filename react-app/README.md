# Dashboard React Application

Ứng dụng React được chuyển đổi từ các file HTML tĩnh sang một Single Page Application (SPA) sử dụng React và React Router.

## Các thay đổi chính

### 1. Loại bỏ jQuery và Bootstrap JS
- Đã loại bỏ tất cả các dependency jQuery và Bootstrap JavaScript
- Thay thế bằng React components với state management
- Dropdown menus và accordions giờ đây sử dụng React hooks (useState)

### 2. Cấu trúc dự án

```
react-app/
├── public/
│   ├── css/          # Tất cả CSS files từ HTML gốc
│   ├── js/           # JavaScript files (không được sử dụng trong React)
│   ├── images/       # Images từ HTML gốc
│   ├── fonts/        # Fonts từ HTML gốc
│   └── index.html    # HTML template chính
├── src/
│   ├── components/   # React components
│   │   ├── Layout.js
│   │   ├── Navbar.js
│   │   └── Sidebar.js
│   ├── pages/        # Các trang của ứng dụng
│   │   ├── Login.js
│   │   ├── DanhSachAff.js
│   │   ├── DanhSachDaiLy.js
│   │   ├── TaoDaiLy.js
│   │   └── TopAff.js
│   ├── App.js        # Main App component với routing
│   └── index.js      # Entry point
└── package.json
```

### 3. Routing
Ứng dụng sử dụng React Router với các routes sau:
- `/` - Redirect đến `/login`
- `/login` - Trang đăng nhập
- `/danh-sach-aff` - Danh sách Affiliate
- `/danh-sach-dai-ly` - Danh sách Đại lý
- `/tao-dai-ly` - Tạo Đại lý mới
- `/top-aff` - Top Affiliate

### 4. Components

#### Layout Component
- Wrapper component cho tất cả các trang
- Bao gồm Navbar và Sidebar
- Có thể tắt Sidebar với prop `showSidebar={false}`

#### Navbar Component
- Dropdown menus sử dụng React state
- Language selector
- Notifications
- User profile menu

#### Sidebar Component
- Accordion menu sử dụng React state
- Navigation links với React Router

## Cài đặt và chạy

### Yêu cầu
- Node.js >= 14
- npm >= 6

### Cài đặt dependencies
```bash
npm install
```

### Chạy development server
```bash
npm start
```

Ứng dụng sẽ mở tại `http://localhost:3000`

### Build cho production
```bash
npm run build
```

Build files sẽ được tạo trong thư mục `build/`

## Tính năng đã thực hiện

✅ Chuyển đổi HTML sang React components
✅ Loại bỏ jQuery và Bootstrap JS
✅ Implement dropdown menus với React state
✅ Implement sidebar accordion với React state
✅ Setup React Router cho navigation
✅ Responsive layout
✅ Login page với form handling

## Các tính năng có thể mở rộng

- Thêm API integration
- Implement authentication
- Thêm state management (Redux, Context API)
- Thêm form validation
- Thêm loading states
- Thêm error handling
- Implement search functionality
- Add pagination cho tables
- Thêm responsive mobile menu

## Lưu ý

- CSS files vẫn giữ nguyên từ HTML gốc
- Một số JavaScript files trong `public/js/` không được sử dụng nữa vì đã được thay thế bằng React functionality
- Warnings về accessibility có thể được fix bằng cách thay `<a href="#">` bằng `<button>` hoặc thêm proper href values
