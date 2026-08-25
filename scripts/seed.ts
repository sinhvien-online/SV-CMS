// @ts-nocheck
import type { Core } from '@strapi/strapi';

/**
 * SV-CMS Database Seed Script
 *
 * Usage: pnpm db:seed
 * Populates MariaDB database (sv_cms) with initial educational data.
 */

async function seed() {
  try {
    const strapi: Core.Strapi = (global as any).strapi;

    if (!strapi) {
      console.error('❌ Strapi instance not found. Make sure the server is running or initialized.');
      process.exit(1);
    }

    console.log('🌱 Starting SV-CMS database seed...');

    // ==========================================
    // 1. School Levels (Cấp học)
    // ==========================================
    const schoolLevelsData = [
      { name: 'Tiểu học', slug: 'tieu-hoc', description: 'Cấp tiểu học (Lớp 1-5)', order: 1, isActive: true },
      { name: 'Trung học cơ sở', slug: 'thcs', description: 'Cấp trung học cơ sở (Lớp 6-9)', order: 2, isActive: true },
      { name: 'Trung học phổ thông', slug: 'thpt', description: 'Cấp trung học phổ thông (Lớp 10-12)', order: 3, isActive: true },
      { name: 'Đại học & Luyện thi', slug: 'dai-hoc', description: 'Đại học, Cao đẳng và luyện thi chứng chỉ', order: 4, isActive: true },
    ];

    const createdLevels: Record<string, any> = {};
    for (const level of schoolLevelsData) {
      try {
        const existing = await strapi.db.query('api::school-level.school-level').findOne({
          where: { slug: level.slug },
        });
        if (!existing) {
          const result = await strapi.db.query('api::school-level.school-level').create({ data: level });
          createdLevels[level.slug] = result;
          console.log(`  ✅ Created school level: ${result.name}`);
        } else {
          createdLevels[level.slug] = existing;
          console.log(`  ℹ️  School level already exists: ${existing.name}`);
        }
      } catch (err) {
        console.warn(`  ⚠️ Error creating school level ${level.name}:`, err);
      }
    }

    // ==========================================
    // 2. Grades (Khối lớp)
    // ==========================================
    const gradesData = [
      { name: 'Lớp 1', slug: 'lop-1', levelSlug: 'tieu-hoc', order: 1 },
      { name: 'Lớp 2', slug: 'lop-2', levelSlug: 'tieu-hoc', order: 2 },
      { name: 'Lớp 3', slug: 'lop-3', levelSlug: 'tieu-hoc', order: 3 },
      { name: 'Lớp 4', slug: 'lop-4', levelSlug: 'tieu-hoc', order: 4 },
      { name: 'Lớp 5', slug: 'lop-5', levelSlug: 'tieu-hoc', order: 5 },
      { name: 'Lớp 6', slug: 'lop-6', levelSlug: 'thcs', order: 6 },
      { name: 'Lớp 7', slug: 'lop-7', levelSlug: 'thcs', order: 7 },
      { name: 'Lớp 8', slug: 'lop-8', levelSlug: 'thcs', order: 8 },
      { name: 'Lớp 9', slug: 'lop-9', levelSlug: 'thcs', order: 9 },
      { name: 'Lớp 10', slug: 'lop-10', levelSlug: 'thpt', order: 10 },
      { name: 'Lớp 11', slug: 'lop-11', levelSlug: 'thpt', order: 11 },
      { name: 'Lớp 12', slug: 'lop-12', levelSlug: 'thpt', order: 12 },
    ];

    const createdGrades: Record<string, any> = {};
    for (const grade of gradesData) {
      try {
        const existing = await strapi.db.query('api::grade.grade').findOne({
          where: { slug: grade.slug },
        });
        if (!existing) {
          const schoolLevel = createdLevels[grade.levelSlug];
          const result = await strapi.db.query('api::grade.grade').create({
            data: {
              name: grade.name,
              slug: grade.slug,
              order: grade.order,
              isActive: true,
              schoolLevel: schoolLevel?.id,
            },
          });
          createdGrades[grade.slug] = result;
          console.log(`  ✅ Created grade: ${result.name}`);
        } else {
          createdGrades[grade.slug] = existing;
          console.log(`  ℹ️  Grade already exists: ${existing.name}`);
        }
      } catch (err) {
        console.warn(`  ⚠️ Error creating grade ${grade.name}:`, err);
      }
    }

    // ==========================================
    // 3. Subjects (Môn học)
    // ==========================================
    const subjectsData = [
      { name: 'Toán học', slug: 'toan-hoc', icon: '📐', color: '#3B82F6', order: 1 },
      { name: 'Ngữ văn', slug: 'ngu-van', icon: '📚', color: '#EC4899', order: 2 },
      { name: 'Tiếng Anh', slug: 'tieng-anh', icon: '🌍', color: '#10B981', order: 3 },
      { name: 'Vật lý', slug: 'vat-ly', icon: '⚡', color: '#F59E0B', order: 4 },
      { name: 'Hóa học', slug: 'hoa-hoc', icon: '🧪', color: '#8B5CF6', order: 5 },
      { name: 'Sinh học', slug: 'sinh-hoc', icon: '🧬', color: '#06B6D4', order: 6 },
      { name: 'Lịch sử', slug: 'lich-su', icon: '🏛️', color: '#D97706', order: 7 },
      { name: 'Địa lý', slug: 'dia-ly', icon: '🗺️', color: '#84CC16', order: 8 },
      { name: 'Tin học / Lập trình', slug: 'tin-hoc', icon: '💻', color: '#6366F1', order: 9 },
    ];

    const createdSubjects: Record<string, any> = {};
    for (const sub of subjectsData) {
      try {
        const existing = await strapi.db.query('api::subject.subject').findOne({
          where: { slug: sub.slug },
        });
        if (!existing) {
          const result = await strapi.db.query('api::subject.subject').create({
            data: {
              ...sub,
              isActive: true,
            },
          });
          createdSubjects[sub.slug] = result;
          console.log(`  ✅ Created subject: ${result.name}`);
        } else {
          createdSubjects[sub.slug] = existing;
          console.log(`  ℹ️  Subject already exists: ${existing.name}`);
        }
      } catch (err) {
        console.warn(`  ⚠️ Error creating subject ${sub.name}:`, err);
      }
    }

    // ==========================================
    // 4. Sample Posts (Bài viết)
    // ==========================================
    const postsData = [
      {
        title: 'Bí quyết ôn thi môn Toán vào 10 đạt điểm 9+',
        slug: 'bi-quyet-on-thi-toan-vao-10',
        content: `<h2>Phương pháp học Toán vào 10 hiệu quả</h2><p>Để đạt điểm cao trong kỳ thi tuyển sinh lớp 10, học sinh cần nắm vững các chuyên đề trọng tâm: Rút gọn biểu thức, Hệ phương trình, Hình học phẳng và Bất đẳng thức.</p><h3>1. Luyện tập theo chuyên đề</h3><p>Hãy phân loại các dạng toán thường gặp và làm bài từ cơ bản đến nâng cao.</p>`,
        excerpt: 'Tổng hợp kinh nghiệm và lộ trình ôn thi môn Toán vào lớp 10 đạt điểm 9+ từ các gia sư thủ khoa sinh viên.',
        featured: true,
        metaTitle: 'Bí quyết ôn thi môn Toán vào 10 đạt điểm 9+',
        metaDescription: 'Lộ trình và mẹo ôn thi Toán vào 10 đạt điểm cao dành cho học sinh THCS.',
        schoolLevel: createdLevels['thcs']?.id,
        grade: createdGrades['lop-9']?.id,
        subject: createdSubjects['toan-hoc']?.id,
      },
      {
        title: 'Tổng hợp ngữ pháp Tiếng Anh THPT Quốc Gia cần nhớ',
        slug: 'tong-hop-ngu-phap-tieng-anh-thpt-quoc-gia',
        content: `<h2>25 chuyên đề ngữ pháp Tiếng Anh trọng tâm</h2><p>Các chuyên đề ngữ pháp quan trọng nhất cho kỳ thi THPT Quốc Gia gồm: Thì của động từ, Câu bị động, Câu điều kiện, Mệnh đề quan hệ và Đảo ngữ.</p>`,
        excerpt: 'Cẩm nang 25 chuyên đề ngữ pháp Tiếng Anh quan trọng nhất cho kỳ thi tốt nghiệp THPT Quốc Gia.',
        featured: true,
        metaTitle: 'Ngữ pháp Tiếng Anh THPT Quốc Gia trọng tâm',
        metaDescription: 'Tổng hợp lý thuyết và bài tập ngữ pháp Tiếng Anh thi tốt nghiệp THPT.',
        schoolLevel: createdLevels['thpt']?.id,
        grade: createdGrades['lop-12']?.id,
        subject: createdSubjects['tieng-anh']?.id,
      },
    ];

    for (const post of postsData) {
      try {
        const existing = await strapi.db.query('api::post.post').findOne({
          where: { slug: post.slug },
        });
        if (!existing) {
          const result = await strapi.db.query('api::post.post').create({
            data: {
              ...post,
              publishedAt: new Date(),
            },
          });
          console.log(`  ✅ Created post: ${result.title}`);
        } else {
          console.log(`  ℹ️  Post already exists: ${existing.title}`);
        }
      } catch (err) {
        console.warn(`  ⚠️ Error creating post ${post.title}:`, err);
      }
    }

    // ==========================================
    // 5. Sample Documents (Tài liệu)
    // ==========================================
    const documentsData = [
      {
        title: 'Bộ 20 đề thi thử Toán vào 10 có đáp án chi tiết',
        slug: 'bo-20-de-thi-thu-toan-vao-10',
        description: 'Tài liệu tuyển chọn 20 đề thi thử vào lớp 10 từ các trường chuyên trên cả nước.',
        fileSize: '15.4 MB',
        isFeatured: true,
        schoolLevel: createdLevels['thcs']?.id,
        grade: createdGrades['lop-9']?.id,
        subject: createdSubjects['toan-hoc']?.id,
      },
    ];

    for (const doc of documentsData) {
      try {
        const existing = await strapi.db.query('api::document.document').findOne({
          where: { slug: doc.slug },
        });
        if (!existing) {
          const result = await strapi.db.query('api::document.document').create({
            data: {
              ...doc,
              publishedAt: new Date(),
            },
          });
          console.log(`  ✅ Created document: ${result.title}`);
        } else {
          console.log(`  ℹ️  Document already exists: ${existing.title}`);
        }
      } catch (err) {
        console.warn(`  ⚠️ Error creating document ${doc.title}:`, err);
      }
    }

    console.log('\n🎉 [SV-CMS] Database seeded successfully with educational content!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();
