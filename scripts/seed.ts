import { Strapi } from '@strapi/strapi';

/**
 * SV-CMS Database Seed Script
 *
 * Usage: pnpm db:seed
 * This script populates the database with initial data for development.
 *
 * Prerequisites: Strapi server must be running (pnpm develop)
 */

async function seed() {
  try {
    // Dynamic import of Strapi to avoid circular dependencies
    const strapi: Strapi = (global as any).strapi;

    if (!strapi) {
      console.error('Strapi instance not found. Make sure the server is running.');
      process.exit(1);
    }

    console.log('🌱 Starting database seed...');

    // ==========================================
    // School Levels
    // ==========================================
    const schoolLevels = [
      { name: 'Tiểu học', slug: 'tieu-hoc', description: 'Cấp tiểu học (Lớp 1-5)' },
      { name: 'Trung học cơ sở', slug: 'thcs', description: 'Cấp trung học cơ sở (Lớp 6-9)' },
      {
        name: 'Trung học phổ thông',
        slug: 'thpt',
        description: 'Cấp trung học phổ thông (Lớp 10-12)',
      },
      { name: 'Đại học', slug: 'dai-hoc', description: 'Cấp đại học' },
    ];

    for (const level of schoolLevels) {
      try {
        const result = await strapi.db
          .query('api::school-level.school-level')
          .create({ data: level });
        console.log(`  ✅ Created school level: ${result.name}`);
      } catch (err) {
        console.log(`  ⚠️  School level "${level.name}" may already exist: ${err}`);
      }
    }

    // ==========================================
    // Grades
    // ==========================================
    const grades = [
      { name: 'Lớp 1', slug: 'lop-1', schoolLevel: 'tieu-hoc' },
      { name: 'Lớp 2', slug: 'lop-2', schoolLevel: 'tieu-hoc' },
      { name: 'Lớp 3', slug: 'lop-3', schoolLevel: 'tieu-hoc' },
      { name: 'Lớp 4', slug: 'lop-4', schoolLevel: 'tieu-hoc' },
      { name: 'Lớp 5', slug: 'lop-5', schoolLevel: 'tieu-hoc' },
      { name: 'Lớp 6', slug: 'lop-6', schoolLevel: 'thcs' },
      { name: 'Lớp 7', slug: 'lop-7', schoolLevel: 'thcs' },
      { name: 'Lớp 8', slug: 'lop-8', schoolLevel: 'thcs' },
      { name: 'Lớp 9', slug: 'lop-9', schoolLevel: 'thcs' },
      { name: 'Lớp 10', slug: 'lop-10', schoolLevel: 'thpt' },
      { name: 'Lớp 11', slug: 'lop-11', schoolLevel: 'thpt' },
      { name: 'Lớp 12', slug: 'lop-12', schoolLevel: 'thpt' },
    ];

    for (const grade of grades) {
      try {
        const result = await strapi.db.query('api::grade.grade').create({ data: grade });
        console.log(`  ✅ Created grade: ${result.name}`);
      } catch (err) {
        console.log(`  ⚠️  Grade "${grade.name}" may already exist: ${err}`);
      }
    }

    // ==========================================
    // Subjects
    // ==========================================
    const subjects = [
      { name: 'Toán học', slug: 'toan-hoc', description: 'Môn Toán' },
      { name: 'Ngữ văn', slug: 'ngu-van', description: 'Môn Ngữ văn' },
      { name: 'Tiếng Anh', slug: 'tieng-anh', description: 'Môn Tiếng Anh' },
      { name: 'Vật lý', slug: 'vat-ly', description: 'Môn Vật lý' },
      { name: 'Hóa học', slug: 'hoa-hoc', description: 'Môn Hóa học' },
      { name: 'Sinh học', slug: 'sinh-hoc', description: 'Môn Sinh học' },
      { name: 'Lịch sử', slug: 'lich-su', description: 'Môn Lịch sử' },
      { name: 'Địa lý', slug: 'dia-ly', description: 'Môn Địa lý' },
      { name: 'Tin học', slug: 'tin-hoc', description: 'Môn Tin học' },
      { name: 'Giáo dục công dân', slug: 'gdcd', description: 'Môn Giáo dục công dân' },
    ];

    for (const subject of subjects) {
      try {
        const result = await strapi.db.query('api::subject.subject').create({ data: subject });
        console.log(`  ✅ Created subject: ${result.name}`);
      } catch (err) {
        console.log(`  ⚠️  Subject "${subject.name}" may already exist: ${err}`);
      }
    }

    // ==========================================
    // Sample Posts
    // ==========================================
    const posts = [
      {
        title: 'Chào mừng đến với SV-CMS',
        slug: 'chao-mung',
        content: 'Đây là bài viết đầu tiên trên hệ thống SV-CMS.',
        status: 'published',
      },
      {
        title: 'Hướng dẫn sử dụng hệ thống',
        slug: 'huong-dan-su-dung',
        content: 'Hướng dẫn chi tiết cách sử dụng hệ thống quản lý nội dung giáo dục.',
        status: 'published',
      },
    ];

    for (const post of posts) {
      try {
        const result = await strapi.db.query('api::post.post').create({ data: post });
        console.log(`  ✅ Created post: ${result.title}`);
      } catch (err) {
        console.log(`  ⚠️  Post "${post.title}" may already exist: ${err}`);
      }
    }

    console.log('\n🎉 Database seeded successfully!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
