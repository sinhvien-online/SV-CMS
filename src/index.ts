import type { Core } from '@strapi/strapi';

async function sendRevalidateWebhook(event: string, model: string, entry: any) {
  const revalidateUrl = process.env.REVALIDATE_URL || 'http://localhost:3000';
  const secret = process.env.REVALIDATE_SECRET || 'sv_revalidate_secret_key_2026';

  const modelName = model.replace('api::', '').split('.')[0];
  
  // Build cache tags for targeted revalidation
  const tags: string[] = [modelName];
  if (entry?.slug) {
    tags.push(`${modelName}:${entry.slug}`);
  }
  if (modelName === 'post') {
    tags.push('posts', 'blog', 'feed');
  } else if (modelName === 'document') {
    tags.push('documents', 'downloads');
  } else if (['school-level', 'grade', 'subject'].includes(modelName)) {
    tags.push('categories', 'taxonomy', 'navigation');
  }

  const payload = {
    event,
    model: modelName,
    slug: entry?.slug,
    id: entry?.id || entry?.documentId,
    tags,
    timestamp: new Date().toISOString(),
  };

  try {
    const url = `${revalidateUrl}/api/revalidate`;
    console.log(`[Strapi Webhook] Triggering cache revalidation for ${modelName} (${event}) -> ${url}`);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-revalidate-secret': secret,
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      console.log(`[Strapi Webhook] ✅ Revalidation successful for ${modelName}:${entry?.slug || entry?.id}`);
    } else {
      console.warn(`[Strapi Webhook] ⚠️ Revalidation returned HTTP ${response.status}`);
    }
  } catch (error) {
    console.warn(`[Strapi Webhook] Could not connect to Next.js revalidation endpoint: ${(error as Error).message}`);
  }
}

export default {
  register() {},

  bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const trackedModels = [
      'api::post.post',
      'api::document.document',
      'api::subject.subject',
      'api::grade.grade',
      'api::school-level.school-level',
    ];

    strapi.db.lifecycles.subscribe({
      models: trackedModels,
      async afterCreate(event) {
        if (event.result) {
          await sendRevalidateWebhook('create', event.model.uid, event.result);
        }
      },
      async afterUpdate(event) {
        if (event.result) {
          await sendRevalidateWebhook('update', event.model.uid, event.result);
        }
      },
      async afterDelete(event) {
        if (event.result) {
          await sendRevalidateWebhook('delete', event.model.uid, event.result);
        }
      },
    });

    // Grant public read permissions for educational endpoints
    (async () => {
      try {
        const publicRole = await strapi.db.query('plugin::users-permissions.role').findOne({
          where: { type: 'public' },
        });

        if (publicRole) {
          const publicActions = [
            'api::school-level.school-level.find',
            'api::school-level.school-level.findOne',
            'api::grade.grade.find',
            'api::grade.grade.findOne',
            'api::subject.subject.find',
            'api::subject.subject.findOne',
            'api::post.post.find',
            'api::post.post.findOne',
            'api::document.document.find',
            'api::document.document.findOne',
          ];

          for (const action of publicActions) {
            const existingPerm = await strapi.db.query('plugin::users-permissions.permission').findOne({
              where: {
                role: publicRole.id,
                action,
              },
            });

            if (!existingPerm) {
              await strapi.db.query('plugin::users-permissions.permission').create({
                data: {
                  action,
                  role: publicRole.id,
                  enabled: true,
                },
              });
            }
          }
          console.log('✅ [SV-CMS] Public API Read Permissions ensured');
        }

        // Auto-seed default school levels if empty
        const countLevels = await strapi.db.query('api::school-level.school-level').count();
        if (countLevels === 0) {
          console.log('🌱 [SV-CMS] Seeding initial educational taxonomy...');
          const levels = [
            { name: 'Tiểu học', slug: 'tieu-hoc', description: 'Cấp tiểu học (Lớp 1-5)', order: 1, isActive: true },
            { name: 'Trung học cơ sở', slug: 'thcs', description: 'Cấp trung học cơ sở (Lớp 6-9)', order: 2, isActive: true },
            { name: 'Trung học phổ thông', slug: 'thpt', description: 'Cấp trung học phổ thông (Lớp 10-12)', order: 3, isActive: true },
            { name: 'Đại học & Luyện thi', slug: 'dai-hoc', description: 'Đại học & Luyện thi', order: 4, isActive: true },
          ];
          for (const lvl of levels) {
            await strapi.db.query('api::school-level.school-level').create({ data: lvl });
          }
          console.log('✅ [SV-CMS] Educational taxonomy auto-seeded');
        }
      } catch (err) {
        console.warn('⚠️ [SV-CMS] Error setting public permissions:', err);
      }
    })();

    console.log('🚀 [SV-CMS] Cache Revalidation Lifecycle Subscribers initialized');
  },
};
