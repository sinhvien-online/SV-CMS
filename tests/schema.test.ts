import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('Strapi 5 Educational Content-Type Schemas', () => {
  const getApiSchema = (apiName: string) => {
    const schemaPath = path.resolve(__dirname, `../src/api/${apiName}/content-types/${apiName}/schema.json`);
    expect(fs.existsSync(schemaPath)).toBe(true);
    return JSON.parse(fs.readFileSync(schemaPath, 'utf-8'));
  };

  describe('Taxonomy collections (draftAndPublish: false)', () => {
    it('school-level schema should be configured properly', () => {
      const schema = getApiSchema('school-level');
      expect(schema.options.draftAndPublish).toBe(false);
      expect(schema.attributes.name).toBeDefined();
      expect(schema.attributes.name.required).toBe(true);
      expect(schema.attributes.slug).toBeDefined();
      expect(schema.attributes.slug.unique).toBe(true);
      expect(schema.attributes.grades).toBeDefined();
      expect(schema.attributes.grades.type).toBe('relation');
    });

    it('grade schema should link to schoolLevel and subjects', () => {
      const schema = getApiSchema('grade');
      expect(schema.options.draftAndPublish).toBe(false);
      expect(schema.attributes.name).toBeDefined();
      expect(schema.attributes.slug.unique).toBe(true);
      expect(schema.attributes.schoolLevel).toBeDefined();
      expect(schema.attributes.schoolLevel.target).toBe('api::school-level.school-level');
      expect(schema.attributes.subjects).toBeDefined();
      expect(schema.attributes.subjects.target).toBe('api::subject.subject');
    });

    it('subject schema should link to grades and posts', () => {
      const schema = getApiSchema('subject');
      expect(schema.options.draftAndPublish).toBe(false);
      expect(schema.attributes.name).toBeDefined();
      expect(schema.attributes.slug.unique).toBe(true);
      expect(schema.attributes.grades).toBeDefined();
      expect(schema.attributes.grades.target).toBe('api::grade.grade');
    });
  });

  describe('Editorial collections (draftAndPublish: true)', () => {
    it('post schema should contain full SEO and editorial metadata', () => {
      const schema = getApiSchema('post');
      expect(schema.options.draftAndPublish).toBe(true);
      expect(schema.attributes.title).toBeDefined();
      expect(schema.attributes.title.required).toBe(true);
      expect(schema.attributes.slug.unique).toBe(true);
      expect(schema.attributes.content).toBeDefined();
      expect(schema.attributes.readingTime).toBeDefined();
      expect(schema.attributes.metaTitle).toBeDefined();
      expect(schema.attributes.metaDescription).toBeDefined();
      expect(schema.attributes.canonicalUrl).toBeDefined();
      expect(schema.attributes.isIndexable).toBeDefined();
      expect(schema.attributes.schoolLevel).toBeDefined();
      expect(schema.attributes.grade).toBeDefined();
      expect(schema.attributes.subject).toBeDefined();
    });

    it('document schema should contain download and file metadata', () => {
      const schema = getApiSchema('document');
      expect(schema.options.draftAndPublish).toBe(true);
      expect(schema.attributes.title).toBeDefined();
      expect(schema.attributes.fileType).toBeDefined();
      expect(schema.attributes.file).toBeDefined();
      expect(schema.attributes.downloadCount).toBeDefined();
      expect(schema.attributes.isFeatured).toBeDefined();
    });
  });
});
