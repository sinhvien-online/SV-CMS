import type { Core } from '@strapi/strapi';

async function sendRevalidateWebhook(event: string, model: string, entry: any) {
  const revalidateUrl = process.env.REVALIDATE_URL || 'http://localhost:3000';
  const secret = process.env.REVALIDATE_SECRET || 'sv_revalidate_secret_key_2026';

  const modelName = model.replace('api::', '').split('.')[0];
  const payload = {
    event,
    model: modelName,
    slug: entry?.slug,
    id: entry?.id || entry?.documentId,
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
      console.log(`[Strapi Webhook] Revalidation successful for ${modelName}:${entry?.slug || entry?.id}`);
    } else {
      console.warn(`[Strapi Webhook] Revalidation failed: HTTP ${response.status}`);
    }
  } catch (error) {
    // Non-blocking error logging
    console.warn(`[Strapi Webhook] Could not reach Next.js revalidation endpoint: ${(error as Error).message}`);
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
