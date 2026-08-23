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
  register({ strapi }: { strapi: Core.Strapi }) {},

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

    console.log('🚀 [SV-CMS] Cache Revalidation Lifecycle Subscribers initialized');
  },
};
