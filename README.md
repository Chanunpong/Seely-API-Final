# Seely API

เว็บสำหรับแนะนำซีรีส์และให้คะแนนรีวิว

## Quick Start
```bash
# Install dependencies
npm install

# Run migrations
npm run build
npm run migration:run

# Start server
npm run start:dev
```

### Project Structure
```
src/
├── auth/              # Authentication & JWT
├── users/             # User
├── series/            # Series CRUD & rating system
├── series-reviews/    # Review 
├── common/            # utilities
├── migrations/        # Database migrations
```

### Test
```bash
npm run test:e2e
```

##  API Endpoint

### Authentication
- `POST /api/v1/auth/register` - สมัครสมาชิก
- `POST /api/v1/auth/login` - เข้าสู่ระบบ
- `POST /api/v1/auth/refresh` - ต่ออายุ token
- `POST /api/v1/auth/logout` - ออกจากระบบ

### Series 
- `GET /api/v1/series` - ดูรายการซีรีย์ (pagination)
- `GET /api/v1/series/:id` - ดูซีรีย์แบบ detail
- `POST /api/v1/series` - สร้างซีรีย์ใหม่ (SERIES_RECOMMENDER)
- `PATCH /api/v1/series/:id` - อัพเดทซีรีย์ (owner only)
- `DELETE /api/v1/series/:id` - ลบซีรีย์ (owner only)

### Reviews 
- `GET /api/v1/series/:id/reviews` - ดูรีวิวทั้งหมดของซีรีย์นั้น
- `PUT /api/v1/series/:id/rating` - ให้คะแนนและรีวิวซีรีย์ (VIEWER)

## Series Categories

- **ส** - ภาพยนตร์ที่ส่งเสริมการเรียนรู้และควรส่งเสริมให้มีการดู
- **ท** - ภาพยนตร์ที่เหมาะสมกับผู้ดูทั่วไป
- **น 13+** - ภาพยนตร์ที่เหมาะสำหรับผู้มีอายุตั้งแต่ 13 ปีขึ้นไป
- **น 15+** - ภาพยนตร์ที่เหมาะสำหรับผู้มีอายุตั้งแต่ 15 ปีขึ้นไป
- **น 18+** - ภาพยนตร์ที่เหมาะสำหรับผู้มีอายุตั้งแต่ 18 ปีขึ้นไป
- **ฉ 20+** - ภาพยนตร์เรื่องนี้ ห้ามผู้มีอายุต่ำกว่า 20 ปีดู (ตรวจบัตรประชาชน)

##  Rule

 **ผู้แนะนำซีรีย์** - สามารถ login และ CRUD ซีรีย์ได้  
 **ผู้รีวิว** - สามารถ login และรีวิวซีรีย์ได้  
 **คนทั่วไป** - ดูรายการซีรีย์ พร้อมคะแนนเฉลี่ยและจำนวนรีวิว  
 **AVGRating** - คะแนนเฉลี่ยอัพเดทอัตโนมัติเมื่อมีรีวิวเพิ่ม  
 **Pagination** - 10 records 
 **Owner Permissions** - เฉพาะเจ้าของแก้ไข/ลบได้  
 **JWT Auth** - Access + Refresh token  

##  Environment Variable

DATABASE_URL=postgresql://user:password@localhost:5432/seely_db
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=15m
REFRESH_JWT_SECRET=your-refresh-secret
REFRESH_JWT_EXPIRES_IN=1h


**ลุยเลยจร้าาาาาาาา To da moon 🚀🚀🚀🚀🚀🚀🚀🚀**